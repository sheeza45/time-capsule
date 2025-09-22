"use client";

import React, { useState } from "react";
import jsPDF from "jspdf";

interface Memory {
  id: number;
  title: string;
  content: string;
  unlockDate: string;
  isUnlocked: boolean;
}

export default function Page() {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [unlockDate, setUnlockDate] = useState("");

  // Add memory
  const handleAddMemory = () => {
    if (!title || !content || !unlockDate) return;

    const today = new Date();
    const unlock = new Date(unlockDate);
    const isUnlocked = unlock <= today;

    setMemories([
      ...memories,
      {
        id: memories.length + 1,
        title,
        content,
        unlockDate,
        isUnlocked,
      },
    ]);

    setTitle("");
    setContent("");
    setUnlockDate("");
  };

  // Export unlocked memories to PDF
  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Unlocked Memories", 10, 20);
    let y = 30;

    memories
      .filter((m) => m.isUnlocked)
      .forEach((m, index) => {
        doc.setFontSize(14);
        doc.text(`${index + 1}. ${m.title}`, 10, y);
        y += 6;
        doc.setFontSize(12);
        doc.text(`Date: ${m.unlockDate}`, 10, y);
        y += 6;
        doc.text(`Content: ${m.content}`, 10, y);
        y += 12;
      });

    doc.save("unlocked_memories.pdf");
  };

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-purple-800 text-white p-6">
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-5xl font-bold text-pink-400 mb-2">Time Capsule & Memory Vault</h1>
        <p className="text-gray-300">Store your memories safely and unlock them in the future!</p>
      </header>

      {/* Add Memory */}
      <section className="mb-12 max-w-3xl mx-auto bg-purple-800/70 p-6 rounded-xl shadow-lg border border-pink-500/40">
        <h2 className="text-2xl font-semibold text-pink-400 mb-4 text-center">📝 Add a Memory</h2>
        <input
          type="text"
          placeholder="Memory Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full mb-2 bg-purple-900 border border-pink-500/40 p-2 rounded-lg text-white"
        />
        <textarea
          placeholder="Memory Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full mb-2 bg-purple-900 border border-pink-500/40 p-2 rounded-lg text-white resize-none"
        />
        <input
          type="date"
          value={unlockDate}
          onChange={(e) => setUnlockDate(e.target.value)}
          min={todayStr}
          className="w-full mb-2 bg-purple-900 border border-pink-500/40 p-2 rounded-lg text-white"
        />
        <button
          onClick={handleAddMemory}
          className="w-full bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg"
        >
          Add Memory
        </button>
      </section>

      {/* Memory Timeline */}
      <section className="mb-12 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold text-pink-400 mb-6 text-center">Memory Timeline</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {memories.map((m) => (
            <div
              key={m.id}
              className={`p-4 rounded-xl shadow-lg border ${
                m.isUnlocked ? "border-green-400 bg-green-900/50" : "border-pink-500 bg-purple-900/50"
              } hover:scale-105 transition transform`}
            >
              <h3 className="text-xl font-bold">{m.title}</h3>
              <p className="mt-1 text-gray-300">Unlock Date: {m.unlockDate}</p>
              {m.isUnlocked ? (
                <p className="mt-2 text-gray-200">{m.content}</p>
              ) : (
                <p className="mt-2 text-gray-500 italic">Locked until {m.unlockDate}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Export PDF */}
      <div className="text-center mb-12">
        <button
          onClick={handleExportPDF}
          className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-xl font-semibold"
        >
          Export Unlocked Memories as PDF
        </button>
      </div>

      <footer className="mt-16 text-sm text-gray-400 text-center">
        ⏳ Built with Next.js + Tailwind CSS + jsPDF | Time Capsule Vault
      </footer>
    </main>
  );
}
