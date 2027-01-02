/* eslint-disable @typescript-eslint/no-explicit-any */
import client from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import { NextRequest, NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";
import { verifyAdminCookie } from "../verifyAdminCookie";
import { revalidatePath } from "next/cache";

// Project Collection from mongodb
const projectCollection = client.db("portfolioDB").collection("projects");

export async function GET() {
  try {
    const projects = await projectCollection
      .find()
      .sort({ displayOrder: 1 })
      .toArray();
    return NextResponse.json(
      {
        success: true,
        data: projects,
      },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("Fetch Error:", error.message);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch projects! Please try again later.",
      },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  if (!(await verifyAdminCookie())) {
    return NextResponse.json(
      {
        success: false,
        message: "Unauthorized: Admin authorization required.",
      },
      { status: 401 },
    );
  }

  try {
    const project = await req.json();

    if (!project) {
      return NextResponse.json(
        {
          success: false,
          error: "No project to post!",
        },
        { status: 400 },
      );
    }

    const result = await projectCollection.insertOne(project);

    // Clear Cache
    revalidatePath("/");

    return NextResponse.json(
      {
        success: result.insertedId,
        data: project,
      },
      {
        status: 201,
      },
    );
  } catch (error: any) {
    console.error(error.message);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to post project!",
      },
      { status: 500 },
    );
  }
}

// Helper function: ক্লাউডিনারি থেকে ছবি ডিলিট করা
async function deleteCloudinaryImage(imageUrl: string | undefined | null) {
  if (
    !imageUrl ||
    typeof imageUrl !== "string" ||
    !imageUrl.includes("res.cloudinary.com")
  ) {
    return;
  }

  try {
    const splitUrl = imageUrl.split("/upload/");
    if (splitUrl.length > 1) {
      const afterUpload = splitUrl[1];
      const parts = afterUpload.split("/");
      // প্রথম পার্ট যদি ভার্সন (v123...) হয় তাহলে বাদ যাবে
      if (parts[0].startsWith("v") && !isNaN(Number(parts[0].substring(1)))) {
        parts.shift();
      }
      const publicIdWithExt = parts.join("/");
      const publicId = publicIdWithExt.substring(
        0,
        publicIdWithExt.lastIndexOf("."),
      );

      if (publicId) {
        await cloudinary.uploader.destroy(publicId);
      }
    }
  } catch (cloudErr: any) {
    console.error("Cloudinary delete helper error:", cloudErr.message);
  }
}

function normalizeImages(image: unknown): string[] {
  if (Array.isArray(image)) {
    return image.filter((item): item is string => typeof item === "string");
  }
  if (typeof image === "string" && image.trim()) {
    return [image];
  }
  return [];
}

export async function PATCH(req: NextRequest) {
  if (!(await verifyAdminCookie())) {
    return NextResponse.json(
      {
        success: false,
        message: "Unauthorized: Admin authorization required.",
      },
      { status: 401 },
    );
  }

  try {
    const body = await req.json();
    const { _id, ...updatedData } = body;

    if (!body || !_id) {
      return NextResponse.json(
        {
          success: false,
          error: "No updated project or ID to change!",
        },
        { status: 400 },
      );
    }

    const filter = { _id: new ObjectId(_id as string) };

    // ১. আগের প্রজেক্টটি ডাটাবেজ থেকে খুঁজে দেখা
    const existingProject = await projectCollection.findOne(filter);

    // ২. আগের কোনো ইমেজ নতুন লিস্টে না থাকলে ক্লাউডিনারি থেকে মুছে ফেলা
    if (updatedData.image && existingProject?.image) {
      const oldImages = normalizeImages(existingProject.image);
      const newImages = new Set(normalizeImages(updatedData.image));

      await Promise.all(
        oldImages
          .filter((url) => !newImages.has(url))
          .map((url) => deleteCloudinaryImage(url)),
      );
    }

    const updatedDoc = {
      $set: updatedData,
    };

    const result = await projectCollection.updateOne(filter, updatedDoc);

    // Clear Cache
    revalidatePath("/");

    return NextResponse.json(
      {
        success: result.modifiedCount > 0,
        data: updatedData,
      },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("Patch Error", error.message);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to update project!",
      },
      {
        status: 500,
      },
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!(await verifyAdminCookie())) {
    return NextResponse.json(
      {
        success: false,
        message: "Unauthorized: Admin authorization required.",
      },
      { status: 401 },
    );
  }

  try {
    const { _id } = await req.json();

    if (!_id) {
      return NextResponse.json(
        {
          success: false,
          error: "Project not found!",
        },
        { status: 404 },
      );
    }

    const projectObjectId = new ObjectId(_id as string);

    // ১. প্রথমে প্রজেক্টটি খুঁজে বের করে ক্লাউডিনারি থেকে ছবিগুলো ডিলিট করা
    const projectToDelete = await projectCollection.findOne({
      _id: projectObjectId,
    });
    if (projectToDelete?.image) {
      const images = normalizeImages(projectToDelete.image);
      await Promise.all(images.map((url) => deleteCloudinaryImage(url)));
    }

    // ২. ডাটাবেজ থেকে প্রজেক্ট ডিলিট করা
    const result = await projectCollection.deleteOne({
      _id: projectObjectId,
    });

    // Clear Cache
    revalidatePath("/");

    return NextResponse.json(
      {
        success: result.deletedCount > 0,
        projectId: _id,
      },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("Delete Error:", error.message);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete project!",
      },
      { status: 500 },
    );
  }
}
