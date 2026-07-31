import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { username, email, password } = await request.json();

    if (!username || !email || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 },
      );
    }

    const cleanUsername = username.trim();
    const cleanEmail = email.trim().toLowerCase();

    const [rows] = await pool.query(
      "SELECT * FROM users WHERE username = ? AND email = ?",
      [cleanUsername, cleanEmail],
    );

    if (rows.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const user = rows[0];

    if (user.password !== password) {
      return NextResponse.json(
        { error: "Incorrect password" },
        { status: 401 },
      );
    }

    return NextResponse.json(
      {
        message: "Login successful",
        username: user.username,
        email: user.email,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}
