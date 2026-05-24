import { NextRequest, NextResponse } from "next/server";

// GET /api/projects — list user's projects
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId") || "guest";
  const page = Number(searchParams.get("page") || 1);
  const limit = Number(searchParams.get("limit") || 10);

  // In production: fetch from Supabase/PostgreSQL
  // const projects = await db.project.findMany({
  //   where: { userId },
  //   include: { clips: { select: { id: true, viralScore: true } } },
  //   orderBy: { createdAt: "desc" },
  //   skip: (page - 1) * limit,
  //   take: limit,
  // });

  const mockProjects = [
    {
      id: "proj_1",
      title: "How I Built a $10K/Month SaaS",
      sourceType: "youtube",
      sourceUrl: "https://youtube.com/watch?v=example",
      duration: 4994,
      status: "completed",
      clipCount: 8,
      avgViralScore: 87,
      createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
      thumbnailUrl: null,
    },
    {
      id: "proj_2",
      title: "Morning Routine That Changed My Life",
      sourceType: "upload",
      sourceUrl: null,
      duration: 1120,
      status: "processing",
      clipCount: 0,
      avgViralScore: null,
      createdAt: new Date(Date.now() - 5 * 3600000).toISOString(),
      thumbnailUrl: null,
    },
  ];

  return NextResponse.json({
    projects: mockProjects,
    total: mockProjects.length,
    page,
    totalPages: 1,
  });
}

// POST /api/projects — create a new project
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, sourceType, sourceUrl, fileId, settings } = body;

    const projectId = `proj_${Date.now()}`;

    return NextResponse.json({
      success: true,
      project: {
        id: projectId,
        title: title || "Untitled Project",
        sourceType,
        sourceUrl,
        fileId,
        settings,
        status: "queued",
        createdAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}

// DELETE /api/projects?id=xxx — delete a project
export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "id required" }, { status: 400 });
  }

  // await db.project.delete({ where: { id } });

  return NextResponse.json({ success: true, message: "Project deleted" });
}
