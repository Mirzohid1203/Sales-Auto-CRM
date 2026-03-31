"use client";

import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, query, where, doc, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Lead, LeadStatus } from "@/types";
import { DragDropContext, Droppable, Draggable, DropResult } from "react-beautiful-dnd";
import { Plus, MoreHorizontal } from "lucide-react";
import toast from "react-hot-toast";

const columns: { id: LeadStatus; title: string; color: string }[] = [
  { id: "new", title: "Yangi", color: "bg-blue-500" },
  { id: "contacted", title: "Bog'lanildi", color: "bg-amber-500" },
  { id: "negotiation", title: "Muzokara", color: "bg-indigo-500" },
  { id: "closed", title: "Yopildi", color: "bg-emerald-500" },
];

export default function PipelinePage() {
  const { user } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, "leads"), where("userId", "==", user.id));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setLeads(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Lead)));
    });

    // Fix for react-beautiful-dnd in StrictMode/SSR
    const animation = requestAnimationFrame(() => setEnabled(true));

    return () => {
      unsubscribe();
      cancelAnimationFrame(animation);
    };
  }, [user]);

  const onDragEnd = async (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const leadId = draggableId;
    const newStatus = destination.droppableId as LeadStatus;

    try {
      await updateDoc(doc(db, "leads", leadId), {
        status: newStatus,
      });
      toast.success(`Status ${newStatus} ga o'zgartirildi!`);
    } catch (error: any) {
      toast.error("Xatolik: " + error.message);
    }
  };

  if (!enabled) return null;

  return (
    <div className="h-[calc(100vh-160px)] flex flex-col space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Savdo Voronkasi (Pipeline)</h1>
          <p className="text-sm text-gray-500">Mijozlarni bosqichma-bosqich boshqarish.</p>
        </div>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex-1 flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
          {columns.map((column) => (
            <div key={column.id} className="flex-shrink-0 w-80 bg-gray-100/50 rounded-3xl p-4 flex flex-col border border-gray-200/50">
              <div className="flex items-center justify-between mb-4 px-2">
                <div className="flex items-center gap-2">
                  <div className={`h-2 w-2 rounded-full ${column.color}`}></div>
                  <h3 className="font-bold text-gray-900">{column.title}</h3>
                  <span className="ml-2 bg-white px-2 py-0.5 rounded-lg text-xs font-bold text-gray-400 border border-gray-100 shadow-sm">
                    {leads.filter((l) => l.status === column.id).length}
                  </span>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>

              <Droppable droppableId={column.id}>
                {(provided, snapshot) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className={`flex-1 space-y-4 min-h-[200px] transition-colors rounded-2xl ${
                      snapshot.isDraggingOver ? "bg-gray-200/50" : ""
                    }`}
                  >
                    {leads
                      .filter((l) => l.status === column.id)
                      .map((lead, index) => (
                        <Draggable key={lead.id} draggableId={lead.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 group ${
                                snapshot.isDragging ? "shadow-2xl ring-2 ring-indigo-500 ring-offset-2 scale-105" : ""
                              }`}
                            >
                              <div className="flex justify-between items-start mb-3">
                                <h4 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                                  {lead.name}
                                </h4>
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                                  {lead.source}
                                </span>
                              </div>
                              <p className="text-sm text-gray-500 mb-4">{lead.phone}</p>
                              <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-auto">
                                <div className="h-6 w-6 rounded-full bg-indigo-50 flex items-center justify-center text-[10px] font-bold text-indigo-600">
                                  {lead.name.charAt(0)}
                                </div>
                                <span className="text-[10px] text-gray-400 font-medium italic">
                                  Moved today
                                </span>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
              
              <button className="mt-4 flex items-center justify-center w-full py-2 border-2 border-dashed border-gray-200 rounded-2xl text-sm font-semibold text-gray-400 hover:border-indigo-300 hover:text-indigo-500 hover:bg-white transition-all group">
                <Plus className="mr-2 h-4 w-4 transform group-hover:rotate-90 transition-transform" />
                Yangi qo'shish
              </button>
            </div>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}
