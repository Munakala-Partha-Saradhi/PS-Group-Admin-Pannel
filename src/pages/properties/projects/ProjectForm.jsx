import { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Formik, Form, Field, FieldArray, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";
import {
  ArrowLeft, ChevronLeft, ChevronRight, Save, Check,
  X, Plus, Trash2, ImagePlus, FileImage
} from "lucide-react";
import { fetchProjectById, createProject, updateProject } from "../../../services/projectService";

const STEPS = ["Basic Info", "Highlights & Amenities", "RERA & Legal", "Unit Plans", "Media"];

const stepSchemas = [
  Yup.object({
    name: Yup.string().required("Project name is required"),
    locality: Yup.string().required("Location is required"),
    project_status: Yup.string().required("Status is required"),
  }),
  Yup.object({}),
  Yup.object({}),
  Yup.object({}),
  Yup.object({}),
];

const LabelField = ({ label, name, type = "text", as, placeholder, rows = 4 }) => (
  <div className="mb-4">
    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">{label}</label>
    <Field
      name={name} type={type} as={as} placeholder={placeholder}
      rows={as === "textarea" ? rows : undefined}
      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-bluetheme focus:ring-1 focus:ring-bluetheme/20 transition bg-white"
    />
    <ErrorMessage name={name} component="p" className="text-red-500 text-xs mt-1 font-medium" />
  </div>
);

// ─── STEP 1: Basic Info ───────────────────────────────────────────────────────
const Step1 = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
    <div className="sm:col-span-2">
      <LabelField label="Project Name *" name="name" placeholder="e.g. Sansara" />
    </div>
    <LabelField label="Locality / Area *" name="locality" placeholder="e.g. Howrah" />
    <LabelField label="Zone" name="zone" placeholder="e.g. Howrah" />
    <LabelField label="Tagline" name="tag_line" placeholder="e.g. Riverfront Luxury Residences" />
    <LabelField label="Budget Range" name="budget_range" placeholder="e.g. 3.5 Cr onwards" />
    <div className="mb-4">
      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Status *</label>
      <Field as="select" name="project_status" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-bluetheme transition bg-white">
        <option value="Active">Active</option>
        <option value="Under Construction">Under Construction</option>
        <option value="Upcoming">Upcoming</option>
        <option value="Ready to Move">Ready to Move</option>
        <option value="Completed">Completed</option>
      </Field>
      <ErrorMessage name="project_status" component="p" className="text-red-500 text-xs mt-1" />
    </div>
    <LabelField label="Project Category" name="project_category" placeholder="e.g. Residential" />
    <LabelField label="Starting Price" name="starting_price" placeholder="e.g. 3.5 Cr" />
    <div className="mb-4">
      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Map / Location URL</label>
      <Field name="location" placeholder="https://maps.app.goo.gl/..." className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-bluetheme transition bg-white" />
    </div>
    <div className="sm:col-span-2">
      <LabelField label="Project Overview" name="overview" as="textarea" rows={5} placeholder="Describe the project..." />
    </div>
  </div>
);

// ─── STEP 2: Highlights & Amenities ──────────────────────────────────────────
const Step2 = ({ values }) => (
  <div className="space-y-8">
    {/* Highlights (metrics) */}
    <div>
      <h3 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-2 mb-4">Key Metrics / Highlights</h3>
      <FieldArray name="highlights_metrics">
        {({ push, remove }) => (
          <div className="space-y-3">
            {(values.highlights_metrics || []).map((_, i) => (
              <div key={i} className="flex gap-2 items-center">
                <Field name={`highlights_metrics.${i}.label`} placeholder="Label (e.g. Towers)" className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-bluetheme" />
                <Field name={`highlights_metrics.${i}.value`} placeholder="Value (e.g. 5)" className="w-1/3 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-bluetheme" />
                <button type="button" onClick={() => remove(i)} className="p-2 text-gray-400 hover:text-red-500 border border-gray-200 rounded-lg shrink-0"><Trash2 className="w-4 h-4" /></button>
              </div>
            ))}
            <button type="button" onClick={() => push({ label: "", value: "" })} className="text-xs font-semibold text-bluetheme flex items-center gap-1 hover:underline">
              <Plus className="w-3 h-3" /> Add Metric
            </button>
          </div>
        )}
      </FieldArray>
    </div>

    {/* Amenity Categories */}
    <div>
      <h3 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-2 mb-4">Amenity Categories</h3>
      <FieldArray name="amenity_categories">
        {({ push, remove }) => (
          <div className="space-y-4">
            {(values.amenity_categories || []).map((cat, i) => (
              <div key={i} className="bg-gray-50 border border-gray-200 rounded-xl p-4 relative group">
                <button type="button" onClick={() => remove(i)} className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition"><Trash2 className="w-3.5 h-3.5" /></button>
                <Field name={`amenity_categories.${i}.Category`} placeholder="Category Name (e.g. Sports Arena)" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mb-3 outline-none focus:border-bluetheme bg-white font-medium" />
                <FieldArray name={`amenity_categories.${i}.items`}>
                  {({ push: pushItem, remove: removeItem }) => (
                    <div className="space-y-2 pl-2 border-l-2 border-blue-100">
                      {(cat.items || []).map((_, j) => (
                        <div key={j} className="flex gap-2">
                          <Field name={`amenity_categories.${i}.items.${j}`} placeholder="Amenity item" className="flex-1 border border-gray-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-bluetheme bg-white" />
                          <button type="button" onClick={() => removeItem(j)} className="p-1.5 text-gray-400 hover:text-red-500"><X className="w-3 h-3" /></button>
                        </div>
                      ))}
                      <button type="button" onClick={() => pushItem("")} className="text-[11px] text-bluetheme flex items-center gap-1 hover:underline font-medium"><Plus className="w-3 h-3" /> Add Item</button>
                    </div>
                  )}
                </FieldArray>
              </div>
            ))}
            <button type="button" onClick={() => push({ Category: "", sort_order: (values.amenity_categories || []).length + 1, items: [""] })} className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-sm font-medium text-gray-500 hover:text-bluetheme hover:border-blue-200 transition flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" /> Add Amenity Category
            </button>
          </div>
        )}
      </FieldArray>
    </div>
  </div>
);

// ─── STEP 3: RERA & Legal ─────────────────────────────────────────────────────
const Step3 = ({ values }) => (
  <div className="space-y-6">
    <div>
      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">RERA ID</label>
      <Field name="rera_id" placeholder="e.g. WBRERA/P/HOW/2024/001857" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-bluetheme bg-white" />
    </div>

    <div>
      <h3 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-2 mb-4">RERA Phase Links</h3>
      <FieldArray name="rera_phase_links">
        {({ push, remove }) => (
          <div className="space-y-3">
            {(values.rera_phase_links || []).map((_, i) => (
              <div key={i} className="bg-gray-50 border border-gray-200 p-4 rounded-xl relative group">
                <button type="button" onClick={() => remove(i)} className="absolute top-2 right-2 p-1.5 bg-white text-gray-400 hover:text-red-500 rounded-md border border-gray-200 transition opacity-0 group-hover:opacity-100"><Trash2 className="w-3.5 h-3.5" /></button>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Phase Name</label>
                    <Field name={`rera_phase_links.${i}.phase`} placeholder="e.g. Phase 1" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-bluetheme bg-white" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Certificate URL</label>
                    <Field name={`rera_phase_links.${i}.url`} placeholder="https://rera.wb.gov.in/..." className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-bluetheme bg-white" />
                  </div>
                </div>
              </div>
            ))}
            <button type="button" onClick={() => push({ phase: "", url: "" })} className="flex items-center gap-1.5 px-4 py-2 border-2 border-dashed border-gray-200 rounded-xl text-sm font-medium text-gray-500 hover:text-bluetheme hover:border-blue-200 transition w-full justify-center">
              <Plus className="w-4 h-4" /> Add RERA Phase
            </button>
          </div>
        )}
      </FieldArray>
    </div>

    <div>
      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Brochure / Flyer PDF Link</label>
      <Field name="flyer_link" placeholder="https://..." className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-bluetheme bg-white" />
    </div>
  </div>
);

// ─── STEP 4: Unit Plans ───────────────────────────────────────────────────────
const Step4 = ({ values }) => (
  <div>
    <h3 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-2 mb-4">Configurations & Pricing</h3>
    <FieldArray name="pricing_units">
      {({ push, remove }) => (
        <div className="space-y-5">
          {(values.pricing_units || []).map((unit, i) => (
            <div key={i} className="bg-gray-50 border border-gray-200 rounded-xl p-4 relative group">
              <button type="button" onClick={() => remove(i)} className="absolute top-2 right-2 p-1.5 bg-white text-gray-400 hover:text-red-500 rounded-md border border-gray-100 shadow-sm transition opacity-0 group-hover:opacity-100"><Trash2 className="w-3.5 h-3.5" /></button>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Configuration</label>
                  <Field name={`pricing_units.${i}.configuration`} placeholder="e.g. 3BHK" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-bluetheme" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Price Range</label>
                  <Field name={`pricing_units.${i}.price_range`} placeholder="e.g. Rs. 3.30 Cr - 3.69 Cr" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-bluetheme" />
                </div>
              </div>
              {/* Floor plan images for this config */}
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Floor Plan Images</label>
                <FieldArray name={`pricing_units.${i}.configuration_images`}>
                  {({ push: pushImg, remove: removeImg }) => (
                    <div className="space-y-2">
                      {(unit.configuration_images || []).map((img, j) => (
                        <div key={j} className="flex gap-2 items-center">
                          {img.url && <img src={img.url} alt="" className="w-10 h-10 rounded object-cover border border-gray-200 shrink-0" onError={(e) => e.target.style.display='none'} />}
                          <Field name={`pricing_units.${i}.configuration_images.${j}.label`} placeholder="Label" className="w-1/3 border border-gray-200 rounded-lg px-2 py-1.5 text-xs bg-white outline-none" />
                          <Field name={`pricing_units.${i}.configuration_images.${j}.url`} placeholder="Image URL" className="flex-1 border border-gray-200 rounded-lg px-2 py-1.5 text-xs bg-white outline-none" />
                          <button type="button" onClick={() => removeImg(j)} className="p-1.5 text-gray-400 hover:text-red-500 shrink-0"><X className="w-3 h-3" /></button>
                        </div>
                      ))}
                      <button type="button" onClick={() => pushImg({ url: "", label: "", sort_order: (unit.configuration_images || []).length + 1 })} className="text-[11px] text-bluetheme flex items-center gap-1 hover:underline font-medium"><Plus className="w-3 h-3" /> Add Image</button>
                    </div>
                  )}
                </FieldArray>
              </div>
            </div>
          ))}
          <button type="button" onClick={() => push({ configuration: "", price_range: "", configuration_images: [] })} className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-sm font-medium text-gray-500 hover:text-bluetheme transition flex items-center justify-center gap-2">
            <Plus className="w-4 h-4" /> Add Configuration
          </button>
        </div>
      )}
    </FieldArray>
  </div>
);

// ─── STEP 5: Media ────────────────────────────────────────────────────────────
const ImageUploadRow = ({ url, label, onRemove, onUrlChange }) => (
  <div className="flex gap-3 items-center bg-gray-50 border border-gray-200 rounded-xl p-3 group">
    <div className="w-16 h-12 rounded-lg bg-gray-200 overflow-hidden shrink-0 border border-gray-200">
      {url ? (
        <img src={url} alt={label} className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
      ) : (
        <div className="w-full h-full flex items-center justify-center"><FileImage className="w-5 h-5 text-gray-300" /></div>
      )}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wide mb-1">{label}</p>
      <input
        value={url}
        onChange={(e) => onUrlChange(e.target.value)}
        placeholder="Image URL (paste or type)"
        className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-bluetheme bg-white"
      />
    </div>
    <button type="button" onClick={onRemove} className="p-1.5 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition shrink-0">
      <Trash2 className="w-4 h-4" />
    </button>
  </div>
);

const Step5 = ({ values, setFieldValue }) => {
  const fileInputRef = useRef(null);
  const siteFileRef = useRef(null);

  const handleGalleryFiles = (e) => {
    const files = Array.from(e.target.files);
    const newItems = files.map((f, idx) => ({
      url: URL.createObjectURL(f),
      label: f.name.replace(/\.[^/.]+$/, ""),
      sort_order: (values.gallery_content || []).length + idx + 1,
      _file: f
    }));
    setFieldValue("gallery_content", [...(values.gallery_content || []), ...newItems]);
  };

  const handleCoverFile = (e) => {
    const file = e.target.files[0];
    if (file) setFieldValue("hero_image_url", URL.createObjectURL(file));
  };

  return (
    <div className="space-y-8">
      {/* Cover Image */}
      <div>
        <h3 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-2 mb-4">Cover / Hero Image</h3>
        <div className="flex gap-4 items-start">
          <div className="w-32 h-24 rounded-xl bg-gray-100 border border-gray-200 overflow-hidden shrink-0">
            {values.hero_image_url
              ? <img src={values.hero_image_url} alt="Cover" className="w-full h-full object-cover" onError={(e) => e.target.style.display='none'} />
              : <div className="w-full h-full flex items-center justify-center"><ImagePlus className="w-6 h-6 text-gray-300" /></div>
            }
          </div>
          <div className="flex-1 space-y-2">
            <input value={values.hero_image_url || ""} onChange={(e) => setFieldValue("hero_image_url", e.target.value)} placeholder="Paste image URL..." className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-bluetheme bg-white" />
            <button type="button" onClick={() => siteFileRef.current?.click()} className="flex items-center gap-2 text-xs font-medium text-gray-500 border border-gray-200 px-3 py-2 rounded-lg hover:bg-gray-50 transition">
              <ImagePlus className="w-4 h-4" /> Upload from device
            </button>
            <input ref={siteFileRef} type="file" accept="image/*" className="hidden" onChange={handleCoverFile} />
          </div>
        </div>
      </div>

      {/* Site Plan */}
      <div>
        <h3 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-2 mb-4">Site / Master Plan</h3>
        <FieldArray name="site_plan_content">
          {({ push, remove }) => (
            <div className="space-y-3">
              {(values.site_plan_content || []).map((item, i) => (
                <ImageUploadRow
                  key={i}
                  url={item.url || ""}
                  label={item.label || `Site Plan ${i + 1}`}
                  onRemove={() => remove(i)}
                  onUrlChange={(val) => setFieldValue(`site_plan_content.${i}.url`, val)}
                />
              ))}
              <button type="button" onClick={() => push({ url: "", label: "Site Plan", sort_order: (values.site_plan_content || []).length + 1 })} className="flex items-center gap-2 text-xs font-medium text-bluetheme hover:underline">
                <Plus className="w-3 h-3" /> Add Site Plan
              </button>
            </div>
          )}
        </FieldArray>
      </div>

      {/* Gallery */}
      <div>
        <h3 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-2 mb-4">Gallery Images</h3>
        <div className="space-y-3">
          {(values.gallery_content || []).map((item, i) => (
            <ImageUploadRow
              key={i}
              url={item.url || ""}
              label={item.label || `Image ${i + 1}`}
              onRemove={() => {
                const next = [...(values.gallery_content || [])];
                next.splice(i, 1);
                setFieldValue("gallery_content", next);
              }}
              onUrlChange={(val) => setFieldValue(`gallery_content.${i}.url`, val)}
            />
          ))}
          <div className="flex gap-3 mt-2">
            <button type="button" onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 px-4 py-2.5 border-2 border-dashed border-gray-300 rounded-xl text-sm text-gray-500 hover:text-bluetheme hover:border-blue-300 transition">
              <ImagePlus className="w-4 h-4" /> Upload Images
            </button>
            <button type="button" onClick={() => {
              const next = [...(values.gallery_content || []), { url: "", label: "", sort_order: (values.gallery_content || []).length + 1 }];
              setFieldValue("gallery_content", next);
            }} className="flex items-center gap-2 px-4 py-2.5 border-2 border-dashed border-gray-200 rounded-xl text-sm text-gray-500 hover:text-bluetheme transition">
              <Plus className="w-4 h-4" /> Add URL
            </button>
          </div>
          <input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden" onChange={handleGalleryFiles} />
        </div>
      </div>

      {/* Video Links */}
      <div>
        <h3 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-2 mb-4">Videos</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Main Video Link</label>
            <Field name="video_link" placeholder="https://youtu.be/..." className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-bluetheme bg-white" />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Testimonial Videos</label>
            <FieldArray name="testimonial_videos">
              {({ push, remove }) => (
                <div className="space-y-2">
                  {(values.testimonial_videos || []).map((_, i) => (
                    <div key={i} className="flex gap-2">
                      <Field name={`testimonial_videos.${i}`} placeholder="https://www.youtube.com/..." className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-bluetheme bg-white" />
                      <button type="button" onClick={() => remove(i)} className="p-2 text-gray-400 hover:text-red-500 border border-gray-200 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  ))}
                  <button type="button" onClick={() => push("")} className="text-xs font-medium text-bluetheme flex items-center gap-1 hover:underline"><Plus className="w-3 h-3" /> Add Video</button>
                </div>
              )}
            </FieldArray>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── MAIN WIZARD ──────────────────────────────────────────────────────────────
const ProjectForm = () => {
  const { id } = useParams();
  const nav = useNavigate();
  const queryClient = useQueryClient();
  const isEdit = Boolean(id) && id !== "new";
  const [step, setStep] = useState(0);

  const { data: existing, isLoading } = useQuery({
    queryKey: ["project", id],
    queryFn: () => fetchProjectById(id),
    enabled: isEdit,
  });

  const { mutate: save, isPending: saving } = useMutation({
    mutationFn: (vals) => isEdit ? updateProject(id, vals) : createProject(vals),
    onSuccess: () => {
      toast.success(isEdit ? "Project updated!" : "Project created!");
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      nav("/projects");
    },
    onError: () => toast.error("Something went wrong"),
  });

  if (isEdit && isLoading) {
    return <div className="h-full flex items-center justify-center p-10 text-gray-400 text-sm">Loading project data...</div>;
  }

  // Build prefilled values from the existing project — matching the real API schema
  const buildPrefilled = (p) => {
    const reraLinks = p.rera_links && typeof p.rera_links === "object" && !Array.isArray(p.rera_links)
      ? Object.entries(p.rera_links).map(([phase, url]) => ({ phase, url }))
      : (p.rera_links || []);

    return {
      name: p.name || p.project_name || "",
      overview: p.overview || p.project_overview || "",
      locality: p.locality || p.location_text || "",
      zone: p.zone || "",
      tag_line: p.tag_line || "",
      budget_range: p.budget_range || "",
      project_status: p.project_status || p.status || "Upcoming",
      project_category: p.project_category || "",
      starting_price: p.starting_price || "",
      location: p.location || "",
      hero_image_url: p.hero_image_url || "",
      rera_id: p.rera_id || "",
      rera_phase_links: reraLinks,
      flyer_link: p.flyer_link || "",
      video_link: p.video_link || "",
      testimonial_videos: p.testimonial_videos || [],
      highlights_metrics: p.highlights?.metrics || [],
      amenity_categories: p.amenities?.amenities || [],
      pricing_units: p.pricing?.units || [],
      unit_plan_content: p.unit_plan_content || [],
      site_plan_content: Array.isArray(p.site_plan_content) ? p.site_plan_content : (p.site_plan_content ? [{ url: p.site_plan_content, label: "Site Plan", sort_order: 1 }] : []),
      gallery_content: p.gallery_content || [],
    };
  };

  const initialValues = existing
    ? buildPrefilled(existing)
    : {
        name: "", overview: "", locality: "", zone: "", tag_line: "", budget_range: "",
        project_status: "Upcoming", project_category: "Residential", starting_price: "", location: "",
        hero_image_url: "", rera_id: "", rera_phase_links: [], flyer_link: "",
        video_link: "", testimonial_videos: [],
        highlights_metrics: [{ label: "", value: "" }],
        amenity_categories: [{ Category: "", sort_order: 1, items: [""] }],
        pricing_units: [{ configuration: "", price_range: "", configuration_images: [] }],
        unit_plan_content: [], site_plan_content: [], gallery_content: [],
      };

  return (
    <div className="h-full overflow-y-auto scrollbar-hide bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => nav("/projects")} className="p-2.5 rounded-full bg-white shadow-sm border border-gray-200 hover:bg-gray-50 transition">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Playfair Display, serif" }}>
              {isEdit ? `Editing: ${existing?.name || "Project"}` : "Create New Project"}
            </h1>
            <p className="text-sm text-gray-400 mt-0.5">{isEdit ? "Update project details below" : "Fill in project details across steps"}</p>
          </div>
        </div>

        {/* Step Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
          {STEPS.map((label, i) => (
            <button key={i} type="button" onClick={() => setStep(i)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all border
                ${i === step ? "bg-bluetheme text-white border-bluetheme shadow-md" :
                  i < step ? "bg-white text-bluetheme border-blue-200" : "bg-white text-gray-400 border-gray-200"}`}
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px]
                ${i === step ? "bg-white/20" : i < step ? "bg-blue-50" : "bg-gray-100"}`}>
                {i < step ? <Check className="w-3 h-3" /> : i + 1}
              </span>
              {label}
            </button>
          ))}
        </div>

        {/* Formik Form */}
        <Formik
          initialValues={initialValues}
          validationSchema={stepSchemas[step]}
          enableReinitialize
          onSubmit={(values) => {
            if (step < STEPS.length - 1) {
              setStep(step + 1);
              window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
              save(values);
            }
          }}
        >
          {({ values, setFieldValue }) => (
            <Form>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 mb-6">
                <h2 className="text-lg font-bold text-gray-900 mb-6" style={{ fontFamily: "Playfair Display, serif" }}>{STEPS[step]}</h2>
                {step === 0 && <Step1 />}
                {step === 1 && <Step2 values={values} />}
                {step === 2 && <Step3 values={values} />}
                {step === 3 && <Step4 values={values} />}
                {step === 4 && <Step5 values={values} setFieldValue={setFieldValue} />}
              </div>

              <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                <button type="button" onClick={() => step === 0 ? nav("/projects") : setStep(step - 1)}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition">
                  <ChevronLeft className="w-4 h-4" /> {step === 0 ? "Cancel" : "Previous"}
                </button>
                <button type="submit" disabled={saving}
                  className="flex items-center gap-2 bg-bluetheme text-white px-8 py-3 rounded-xl text-sm font-semibold hover:bg-blue-800 transition shadow-lg shadow-bluetheme/20 disabled:opacity-60">
                  {step < STEPS.length - 1
                    ? <> Next <ChevronRight className="w-4 h-4" /> </>
                    : <> {saving ? "Saving..." : isEdit ? "Save Changes" : "Publish Project"} <Save className="w-4 h-4" /></>
                  }
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default ProjectForm;
