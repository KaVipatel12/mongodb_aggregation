// app/api/quiz/history/route.ts
import { NextResponse } from 'next/server';
import { Course } from '@/models/models';
import { connect } from '@/db/dbConfig';

export async function GET() {
  try {
    await connect();

    /**
     * 🔍 Aggregation Examples in MongoDB
     * -----------------------------------
     * Uncomment the block you want to run
     */

    /**
     * 1. $match + $project
     * Filters courses and selects specific fields
     */
    // const result = await Course.aggregate([
    //   { $match: { status: "approved", price: { $lte: 500 } } },
    //   { $project: { title: 1, price: 1 } }
    // ]);

    /**
     * 2. $group + $sort
     * Groups courses by category and calculates total price
     */
    // const result = await Course.aggregate([
    //   { $group: { _id: "$category", totalPrice: { $sum: "$price" } } },
    //   { $sort: { totalPrice: -1 } }
    // ]);

    /**
     * 3. $lookup + $unwind + $project
     * Joins educator details from 'users' collection
     */
    // const result = await Course.aggregate([
    //   {
    //     $lookup: {
    //       from: "users",
    //       localField: "educator",
    //       foreignField: "_id",
    //       as: "educatorDetails"
    //     }
    //   },
    //   { $unwind: "$educatorDetails" },
    //   {
    //     $project: {
    //       title: 1,
    //       category: 1,
    //       price: 1,
    //       "educatorDetails.username": 1,
    //       "educatorDetails.email": 1
    //     }
    //   }
    // ]);

    /**
     * 4. $addFields + $project
     * Calculates discounted final price
     */
    // const result = await Course.aggregate([
    //   {
    //     $addFields: {
    //       finalPrice: {
    //         $subtract: [
    //           "$price",
    //           {
    //             $divide: [
    //               { $multiply: ["$price", { $ifNull: ["$discount", 0] }] },
    //               100
    //             ]
    //           }
    //         ]
    //       }
    //     }
    //   },
    //   {
    //     $project: {
    //       title: 1,
    //       price: 1,
    //       discount: 1,
    //       finalPrice: { $round: ["$finalPrice", 0] }
    //     }
    //   }
    // ]);

    /**
     * 5. $facet
     * Run multiple aggregations simultaneously
     */
    // const result = await Course.aggregate([
    //   {
    //     $facet: {
    //       totalPublishedCount: [
    //         { $match: { status: "approved" } },
    //         { $count: "total" }
    //       ],
    //       topEnrolled: [
    //         { $match: { status: "approved" } },
    //         { $sort: { totalEnrollment: -1 } },
    //         { $limit: 3 },
    //         { $project: { title: 1, totalEnrollment: 1 } }
    //       ],
    //       recentCourses: [
    //         { $match: { status: "approved" } },
    //         { $sort: { createdAt: -1 } },
    //         { $limit: 5 },
    //         { $project: { title: 1, createdAt: 1 } }
    //       ]
    //     }
    //   }
    // ]);

    /**
     * 6. $unwind + $lookup + $project
     * Flatten chapters array and join with chapter details
     */
    // const result = await Course.aggregate([
    //   {
    //     $lookup: {
    //       from: "chapters",
    //       localField: "chapters",
    //       foreignField: "_id",
    //       as: "chapterDetails"
    //     }
    //   },
    //   { $unwind: "$chapterDetails" },
    //   {
    //     $project: {
    //       courseTitle: "$title",
    //       chapterTitle: "$chapterDetails.title",
    //       chapterId: "$chapterDetails._id"
    //     }
    //   }
    // ]);

    /**
     * 7. $sortByCount
     * Count courses by category and sort them
     */
    const result = await Course.aggregate([
      { $sortByCount: "$category" }
    ]);

    return NextResponse.json(
      { message: result },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error in aggregation:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
