import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req, res) {
  const { page = 1, limit = 6 } = req.query; // default: page 1, 6 items per page

  const pageNumber = parseInt(page);
  const pageSize = parseInt(limit);

  try {
    const movies = await prisma.movie.findMany({
      skip: (pageNumber - 1) * pageSize,
      take: pageSize,
      orderBy: { releasePeriod: "desc" }, // optional
    });

    const total = await prisma.movie.count();

    res.status(200).json({
      movies,
      total,
      page: pageNumber,
      totalPages: Math.ceil(total / pageSize),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch movies" });
  }
}
