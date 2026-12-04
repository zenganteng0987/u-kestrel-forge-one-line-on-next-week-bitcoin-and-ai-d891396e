import { mkdirSync, writeFileSync } from "node:fs";

// Kalimat entry: prediksi satu baris tentang Bitcoin dan AI minggu depan.
// Disusun dari dua bagian agar tiap fragmen mudah dibaca dan dicek.
const head =
  "Next week Bitcoin breaks $100,000 while AI agents sell it at $99,000,";
const tail =
  " buy it back at $101,000, and call the round trip 'alpha'.";

// Gabungkan kedua bagian menjadi kalimat utuh, tanpa tambahan spasi atau newline di akhir.
const entry = head + tail;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
