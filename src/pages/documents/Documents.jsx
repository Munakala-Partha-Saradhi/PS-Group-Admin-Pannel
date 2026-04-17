import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";
import {
  FileText, Plus, Trash2, Download, ExternalLink, Upload,
  X, Search, ChevronRight, RefreshCw, BookOpen, Shield,
  Scale, GraduationCap, HelpCircle
} from "lucide-react";
import { fetchDocuments, createDocument, deleteDocument } from "../../services/documentService";
import ConfirmPopup from "../../components/ConfirmPopup";

// ─── Category config ──────────────────────────────────────────────────────────
const CATEGORIES = [
  { key: "marketing", label: "Marketing Collaterals", icon: BookOpen, color: "bg-purple-100 text-purple-700", accent: "#7c3aed" },
  { key: "faq", label: "FAQ Documents", icon: HelpCircle, color: "bg-blue-100 text-blue-700", accent: "#1d4ed8" },
  { key: "training", label: "Training Documents", icon: GraduationCap, color: "bg-green-100 text-green-700", accent: "#15803d" },
  { key: "brokerage", label: "Brokerage Policies", icon: Shield, color: "bg-orange-100 text-orange-700", accent: "#c2410c" },
  { key: "legal", label: "Legal Forms", icon: Scale, color: "bg-red-100 text-red-700", accent: "#b91c1c" },
];

// ─── Upload Schema ─────────────────────────────────────────────────────────────
const uploadSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  category: Yup.string().required("Category is required"),
  description: Yup.string(),
});

// ─── Upload Drawer ─────────────────────────────────────────────────────────────
const UploadDrawer = ({ onClose, defaultCategory, onSuccess }) => {
  const [file, setFile] = useState(null);
  const { mutate: upload, isPending } = useMutation({
    mutationFn: (data) => createDocument(data),
    onSuccess: () => {
      toast.success("Document uploaded!");
      onSuccess();
      onClose();
    },
    onError: () => toast.error("Upload failed"),
  });

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-gray-900" style={{ fontFamily: "PPMori, sans-serif" }}>
            Upload Document
          </h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 transition">
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        <Formik
          initialValues={{ title: "", category: defaultCategory || "marketing", description: "" }}
          validationSchema={uploadSchema}
          onSubmit={(values) => {
            const formData = new FormData();
            formData.append("title", values.title);
            formData.append("category", values.category);
            formData.append("description", values.description);
            if (file) formData.append("file", file);
            upload(formData);
          }}
        >
          {() => (
            <Form className="px-5 py-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Title *</label>
                <Field name="title" placeholder="Document title" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-bluetheme transition" />
                <ErrorMessage name="title" component="p" className="text-red-500 text-xs mt-1" />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Category *</label>
                <Field as="select" name="category" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-bluetheme transition">
                  {CATEGORIES.map((c) => (
                    <option key={c.key} value={c.key}>{c.label}</option>
                  ))}
                </Field>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
                <Field as="textarea" name="description" rows={2} placeholder="Optional notes..." className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-bluetheme transition" />
              </div>

              {/* File Drop */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">File (PDF / Image)</label>
                {file ? (
                  <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-3 py-2.5">
                    <FileText className="w-4 h-4 text-bluetheme shrink-0" />
                    <span className="text-sm text-gray-700 truncate flex-1">{file.name}</span>
                    <button type="button" onClick={() => setFile(null)}>
                      <X className="w-4 h-4 text-gray-400 hover:text-red-500 transition" />
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-xl py-6 cursor-pointer hover:border-bluetheme/50 hover:bg-blue-50/20 transition">
                    <Upload className="w-5 h-5 text-gray-400 mb-1" />
                    <p className="text-xs text-gray-500">Click to select file</p>
                    <input type="file" accept=".pdf,image/*" onChange={(e) => setFile(e.target.files[0])} className="hidden" />
                  </label>
                )}
              </div>

              <div className="flex gap-3 pt-1">
                <button type="button" onClick={onClose} className="flex-1 border border-gray-200 rounded-lg py-2.5 text-sm text-gray-600 hover:bg-gray-50 transition">
                  Cancel
                </button>
                <button type="submit" disabled={isPending} className="flex-1 bg-bluetheme text-white rounded-lg py-2.5 text-sm font-medium hover:bg-blue-800 transition disabled:opacity-60">
                  {isPending ? "Uploading..." : "Upload"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

// ─── Document Row ─────────────────────────────────────────────────────────────
const DocRow = ({ doc, onDelete }) => {
  const title = doc.title || doc.document_title || "Untitled";
  const url = doc.file_url || doc.url || "#";
  const size = doc.file_size || "";
  const uploadedAt = doc.created_at ? new Date(doc.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";
  const isPdf = (url || "").toLowerCase().endsWith(".pdf");

  return (
    <div className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50 transition group border-b border-gray-50 last:border-0">
      <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
        <FileText className="w-4 h-4 text-bluetheme" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-800 truncate">{title}</p>
        <p className="text-xs text-gray-400 mt-0.5">{uploadedAt} {size && `· ${size}`}</p>
      </div>
      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition">
        <a href={url} target="_blank" rel="noreferrer"
          className="p-1.5 rounded-lg border border-gray-200 hover:bg-white text-gray-500 transition" title="Open">
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
        {isPdf && (
          <a href={url} download
            className="p-1.5 rounded-lg border border-gray-200 hover:bg-white text-gray-500 transition" title="Download">
            <Download className="w-3.5 h-3.5" />
          </a>
        )}
        <button onClick={() => onDelete(doc)} className="p-1.5 rounded-lg border border-red-100 bg-red-50 hover:bg-red-100 text-red-500 transition" title="Delete">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

// ─── Category Panel ───────────────────────────────────────────────────────────
const CategoryPanel = ({ cat, allDocs, onUpload, onDelete }) => {
  const [expanded, setExpanded] = useState(false);
  const [search, setSearch] = useState("");
  const docs = allDocs.filter((d) => {
    const matchCat = (d.category || "").toLowerCase() === cat.key;
    const matchSearch = (d.title || "").toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });
  const Icon = cat.icon;

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Header */}
      <div
        className="flex items-center gap-3 px-4 py-4 cursor-pointer hover:bg-gray-50/50 transition"
        onClick={() => setExpanded(!expanded)}
      >
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${cat.color}`}>
          <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900" style={{ fontFamily: "PPMori, sans-serif" }}>
            {cat.label}
          </p>
          <p className="text-xs text-gray-400">{docs.length} document{docs.length !== 1 ? "s" : ""}</p>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); onUpload(cat.key); }}
          className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-100 transition text-gray-600"
        >
          <Plus className="w-3 h-3" /> Upload
        </button>
        <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${expanded ? "rotate-90" : ""}`} />
      </div>

      {/* Expanded content */}
      {expanded && (
        <div className="border-t border-gray-100">
          {docs.length > 3 && (
            <div className="px-4 py-2 border-b border-gray-100">
              <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3">
                <Search className="w-3.5 h-3.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="py-1.5 text-xs outline-none w-full bg-transparent text-gray-700 placeholder:text-gray-300"
                />
              </div>
            </div>
          )}
          {docs.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-xs text-gray-400">No documents yet</p>
              <button
                onClick={() => onUpload(cat.key)}
                className="mt-2 text-xs text-bluetheme hover:underline font-medium"
              >
                Upload first document
              </button>
            </div>
          ) : (
            <div>
              {docs.map((doc) => (
                <DocRow key={doc.id || doc.document_id} doc={doc} onDelete={onDelete} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ─── MAIN PAGE ─────────────────────────────────────────────────────────────────
const Documents = () => {
  const queryClient = useQueryClient();
  const [showUpload, setShowUpload] = useState(false);
  const [uploadCategory, setUploadCategory] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["admin-documents"],
    queryFn: () => fetchDocuments(),
  });

  const { mutate: doDelete, isPending: deleting } = useMutation({
    mutationFn: (id) => deleteDocument(id),
    onSuccess: () => {
      toast.success("Document deleted");
      queryClient.invalidateQueries({ queryKey: ["admin-documents"] });
      setDeleteTarget(null);
    },
    onError: () => toast.error("Failed to delete document"),
  });

  const allDocs = data?.documents || data?.data || data || [];
  const totalDocs = allDocs.length;

  return (
    <div className="h-full overflow-y-auto scrollbar-hide bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl font-semibold text-gray-900" style={{ fontFamily: "PPMori, sans-serif" }}>
              Documents
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">{totalDocs} document{totalDocs !== 1 ? "s" : ""} across {CATEGORIES.length} categories</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => refetch()} className="border border-gray-200 bg-white rounded-lg px-3 py-2.5 hover:bg-gray-50 transition">
              <RefreshCw className="w-4 h-4 text-gray-400" />
            </button>
            <button
              onClick={() => { setUploadCategory(null); setShowUpload(true); }}
              className="flex items-center gap-2 bg-bluetheme text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-800 transition"
            >
              <Plus className="w-4 h-4" /> Upload Document
            </button>
          </div>
        </div>

        {/* Category panels */}
        {isLoading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 p-4 h-16 animate-pulse">
                <div className="flex gap-3 items-center">
                  <div className="w-9 h-9 bg-gray-100 rounded-lg" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 bg-gray-100 rounded w-1/4" />
                    <div className="h-2 bg-gray-100 rounded w-1/6" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {CATEGORIES.map((cat) => (
              <CategoryPanel
                key={cat.key}
                cat={cat}
                allDocs={allDocs}
                onUpload={(key) => { setUploadCategory(key); setShowUpload(true); }}
                onDelete={(doc) => setDeleteTarget({ id: doc.id || doc.document_id, name: doc.title || "this document" })}
              />
            ))}
          </div>
        )}
      </div>

      {/* Upload drawer */}
      {showUpload && (
        <UploadDrawer
          defaultCategory={uploadCategory}
          onClose={() => setShowUpload(false)}
          onSuccess={() => queryClient.invalidateQueries({ queryKey: ["admin-documents"] })}
        />
      )}

      {/* Delete confirm */}
      {deleteTarget && (
        <ConfirmPopup
          message={`Delete "${deleteTarget.name}"? This cannot be undone.`}
          onConfirm={() => doDelete(deleteTarget.id)}
          onCancel={() => setDeleteTarget(null)}
          loading={deleting}
        />
      )}
    </div>
  );
};

export default Documents;
