import { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Formik, Form, Field, FieldArray, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";
import {
  ArrowLeft, ChevronLeft, ChevronRight, Save, Check,
  Plus, Trash2, X, ImagePlus, FileImage, ToggleLeft, ToggleRight
} from "lucide-react";
import { fetchEventById, createEvent, updateEvent } from "../../services/eventService";

const STEPS = ["Event Details", "Highlights & Schedule", "Media & Gallery"];

const stepSchemas = [
  Yup.object({
    event_name: Yup.string().required("Event name is required"),
    event_date: Yup.string().required("Date is required"),
    start_time: Yup.string().required("Start time is required"),
    venue_name: Yup.string().required("Venue is required"),
    event_status: Yup.string().required("Status is required"),
  }),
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

// ─── STEP 1: Event Details ────────────────────────────────────────────────────
const Step1 = ({ values, setFieldValue }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
    <div className="sm:col-span-2">
      <LabelField label="Event Name *" name="event_name" placeholder="e.g. PS Udaan" />
    </div>
    <div className="sm:col-span-2">
      <LabelField label="Event Title / Subtitle" name="event_title" placeholder="e.g. A NIGHT TO REMEMBER" />
    </div>
    <div className="sm:col-span-2">
      <LabelField label="Short Description" name="event_description" placeholder="One-line teaser..." />
    </div>
    <LabelField label="Event Date *" name="event_date" type="date" />
    <LabelField label="Start Time *" name="start_time" type="time" />
    <LabelField label="End Time" name="end_time" type="time" />
    <LabelField label="Category" name="category" placeholder="e.g. Celebration Event" />
    <div className="mb-4">
      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Event Status *</label>
      <Field as="select" name="event_status" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-bluetheme transition bg-white">
        <option value="approved">Approved</option>
        <option value="pending">Pending</option>
        <option value="cancelled">Cancelled</option>
        <option value="completed">Completed</option>
      </Field>
    </div>
    <div className="mb-4">
      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Event Type</label>
      <Field as="select" name="event_type" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-bluetheme transition bg-white">
        <option value="general">General</option>
        <option value="featured">Featured</option>
        <option value="exclusive">Exclusive</option>
      </Field>
    </div>
    <LabelField label="Max Attendees" name="max_attendees" type="number" placeholder="e.g. 500" />
    <div className="sm:col-span-2">
      <LabelField label="Venue Name *" name="venue_name" placeholder="e.g. Bengal State Room, ITC Royal Bengal" />
    </div>
    <div className="sm:col-span-2">
      <LabelField label="Venue Address" name="venue_address" placeholder="Full address..." />
    </div>
    <LabelField label="Venue Phone" name="venue_phone" placeholder="+91 ..." />
    <LabelField label="Venue Email" name="venue_email" placeholder="events@..." />
    <div className="sm:col-span-2">
      <LabelField label="About Event" name="about_event" as="textarea" rows={5} placeholder="Detailed description of the event..." />
    </div>

    {/* Registration toggle */}
    <div className="sm:col-span-2 flex items-center justify-between bg-gray-50 rounded-xl px-4 py-4 border border-gray-100">
      <div>
        <p className="text-sm font-semibold text-gray-800">Registration Open</p>
        <p className="text-xs text-gray-400 mt-0.5">Allow new registrations for this event</p>
      </div>
      <button type="button" onClick={() => setFieldValue("registration_open", !values.registration_open)} className="transition">
        {values.registration_open
          ? <ToggleRight className="w-9 h-9 text-green-500" />
          : <ToggleLeft className="w-9 h-9 text-gray-400" />
        }
      </button>
    </div>
  </div>
);

// ─── STEP 2: Highlights & Schedule ───────────────────────────────────────────
const Step2 = ({ values }) => (
  <div className="space-y-8">
    {/* Highlights */}
    <div>
      <h3 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-2 mb-4">Event Highlights</h3>
      <FieldArray name="highlights">
        {({ push, remove }) => (
          <div className="space-y-2">
            {(values.highlights || []).map((_, i) => (
              <div key={i} className="flex gap-2">
                <Field name={`highlights.${i}`} placeholder="e.g. Live Performance" className="flex-1 border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-bluetheme bg-white" />
                <button type="button" onClick={() => remove(i)} className="p-2 text-gray-400 hover:text-red-500 border border-gray-200 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            <button type="button" onClick={() => push("")} className="text-xs font-semibold text-bluetheme flex items-center gap-1 hover:underline">
              <Plus className="w-3 h-3" /> Add Highlight
            </button>
          </div>
        )}
      </FieldArray>
    </div>

    {/* Schedule */}
    <div>
      <h3 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-2 mb-4">Schedule / Timeline</h3>
      <FieldArray name="schedule">
        {({ push, remove }) => (
          <div className="space-y-3">
            {(values.schedule || []).map((_, i) => (
              <div key={i} className="bg-gray-50 border border-gray-200 rounded-xl p-4 relative group">
                <button type="button" onClick={() => remove(i)} className="absolute top-2 right-2 p-1.5 bg-white text-gray-400 hover:text-red-500 rounded-md border border-gray-100 transition opacity-0 group-hover:opacity-100">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Time</label>
                    <Field name={`schedule.${i}.schedule_time`} placeholder="e.g. 7:00 PM" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-bluetheme" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Activity</label>
                    <Field name={`schedule.${i}.title`} placeholder="e.g. Welcome & Arrival" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-bluetheme" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Location</label>
                    <Field name={`schedule.${i}.location`} placeholder="e.g. Main Hall" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-bluetheme" />
                  </div>
                </div>
              </div>
            ))}
            <button type="button" onClick={() => push({ schedule_time: "", title: "", location: "", display_order: (values.schedule || []).length + 1 })}
              className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-sm font-medium text-gray-500 hover:text-bluetheme transition flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" /> Add Schedule Item
            </button>
          </div>
        )}
      </FieldArray>
    </div>
  </div>
);

// ─── STEP 3: Media ────────────────────────────────────────────────────────────
const ImageRow = ({ url, label, onRemove, onUrlChange }) => (
  <div className="flex gap-3 items-center bg-gray-50 border border-gray-200 rounded-xl p-3 group">
    <div className="w-16 h-12 rounded-lg bg-gray-200 overflow-hidden shrink-0 border border-gray-200">
      {url
        ? <img src={url} alt="" className="w-full h-full object-cover" onError={(e) => e.target.style.display = 'none'} />
        : <div className="w-full h-full flex items-center justify-center"><FileImage className="w-4 h-4 text-gray-300" /></div>
      }
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wide mb-1">{label}</p>
      <input value={url} onChange={(e) => onUrlChange(e.target.value)} placeholder="Image URL" className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-bluetheme bg-white" />
    </div>
    <button type="button" onClick={onRemove} className="p-1.5 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition shrink-0">
      <Trash2 className="w-4 h-4" />
    </button>
  </div>
);

const Step3 = ({ values, setFieldValue }) => {
  const bannerRef = useRef(null);
  const galleryRef = useRef(null);

  const handleGalleryFiles = (e) => {
    const files = Array.from(e.target.files);
    const newItems = files.map((f, idx) => ({
      id: Date.now() + idx,
      image_url: URL.createObjectURL(f),
      caption: f.name.replace(/\.[^/.]+$/, ""),
      display_order: (values.gallery || []).length + idx + 1,
    }));
    setFieldValue("gallery", [...(values.gallery || []), ...newItems]);
  };

  return (
    <div className="space-y-8">
      {/* Banner Image */}
      <div>
        <h3 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-2 mb-4">Banner / Hero Image</h3>
        <div className="flex gap-4 items-start">
          <div className="w-32 h-24 rounded-xl bg-gray-100 border border-gray-200 overflow-hidden shrink-0">
            {values.banner_image_url
              ? <img src={values.banner_image_url} alt="Banner" className="w-full h-full object-cover" onError={(e) => e.target.style.display = 'none'} />
              : <div className="w-full h-full flex items-center justify-center"><ImagePlus className="w-6 h-6 text-gray-300" /></div>
            }
          </div>
          <div className="flex-1 space-y-2">
            <input value={values.banner_image_url || ""} onChange={(e) => setFieldValue("banner_image_url", e.target.value)} placeholder="Paste banner image URL..." className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-bluetheme bg-white" />
            <button type="button" onClick={() => bannerRef.current?.click()} className="flex items-center gap-2 text-xs font-medium text-gray-500 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition">
              <ImagePlus className="w-4 h-4" /> Upload from device
            </button>
            <input ref={bannerRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files[0]; if (f) setFieldValue("banner_image_url", URL.createObjectURL(f)); }} />
          </div>
        </div>
      </div>

      {/* Gallery */}
      <div>
        <h3 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-2 mb-4">Event Gallery Photos</h3>
        <div className="space-y-3">
          {(values.gallery || []).map((img, i) => (
            <ImageRow
              key={img.id || i}
              url={img.image_url || ""}
              label={img.caption || `Photo ${i + 1}`}
              onRemove={() => {
                const next = [...(values.gallery || [])];
                next.splice(i, 1);
                setFieldValue("gallery", next);
              }}
              onUrlChange={(val) => setFieldValue(`gallery.${i}.image_url`, val)}
            />
          ))}
          <div className="flex gap-3">
            <button type="button" onClick={() => galleryRef.current?.click()} className="flex items-center gap-2 px-4 py-2.5 border-2 border-dashed border-gray-300 rounded-xl text-sm text-gray-500 hover:text-bluetheme hover:border-blue-300 transition">
              <ImagePlus className="w-4 h-4" /> Upload Files
            </button>
            <button type="button" onClick={() => setFieldValue("gallery", [...(values.gallery || []), { id: Date.now(), image_url: "", caption: "", display_order: (values.gallery || []).length + 1 }])}
              className="flex items-center gap-2 px-4 py-2.5 border-2 border-dashed border-gray-200 rounded-xl text-sm text-gray-500 hover:text-bluetheme transition">
              <Plus className="w-4 h-4" /> Add URL
            </button>
          </div>
          <input ref={galleryRef} type="file" accept="image/*" multiple className="hidden" onChange={handleGalleryFiles} />
        </div>
      </div>
    </div>
  );
};

// ─── MAIN WIZARD ──────────────────────────────────────────────────────────────
const EventForm = () => {
  const { id } = useParams();
  const nav = useNavigate();
  const queryClient = useQueryClient();
  const isEdit = Boolean(id) && id !== "new";
  const [step, setStep] = useState(0);

  const { data: response, isLoading } = useQuery({
    queryKey: ["event", id],
    queryFn: () => fetchEventById(id),
    enabled: isEdit,
  });

  const existing = response?.event || response;

  const { mutate: save, isPending: saving } = useMutation({
    mutationFn: (vals) => isEdit ? updateEvent(id, vals) : createEvent(vals),
    onSuccess: () => {
      toast.success(isEdit ? "Event updated!" : "Event created!");
      queryClient.invalidateQueries({ queryKey: ["events"] });
      nav("/events");
    },
    onError: () => toast.error("Something went wrong"),
  });

  if (isEdit && isLoading) {
    return <div className="h-full flex items-center justify-center text-gray-400 text-sm">Loading event data...</div>;
  }

  const initialValues = existing ? {
    event_name: existing.event_name || "",
    event_title: existing.event_title || "",
    event_description: existing.event_description || "",
    about_event: existing.about_event || "",
    event_date: existing.event_date || "",
    start_time: existing.start_time || "",
    end_time: existing.end_time || "",
    venue_name: existing.venue_name || "",
    venue_address: existing.venue_address || "",
    venue_phone: existing.venue_phone || "",
    venue_email: existing.venue_email || "",
    category: existing.category || "",
    event_type: existing.event_type || "general",
    event_status: existing.event_status || "approved",
    max_attendees: existing.max_attendees || "",
    registration_open: existing.registration_open ?? true,
    banner_image_url: existing.banner_image_url || "",
    highlights: existing.highlights || [],
    schedule: existing.schedule || [],
    gallery: existing.gallery || [],
  } : {
    event_name: "", event_title: "", event_description: "", about_event: "",
    event_date: "", start_time: "", end_time: "",
    venue_name: "", venue_address: "", venue_phone: "", venue_email: "",
    category: "", event_type: "general", event_status: "approved",
    max_attendees: "", registration_open: true,
    banner_image_url: "",
    highlights: [""],
    schedule: [{ schedule_time: "", title: "", location: "", display_order: 1 }],
    gallery: [],
  };

  return (
    <div className="h-full overflow-y-auto scrollbar-hide bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => nav("/events")} className="p-2.5 rounded-full bg-white shadow-sm border border-gray-200 hover:bg-gray-50 transition">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Playfair Display, serif" }}>
              {isEdit ? `Editing: ${existing?.event_name || "Event"}` : "Create New Event"}
            </h1>
            <p className="text-sm text-gray-400 mt-0.5">{isEdit ? "Update event details below" : "Fill in event details across steps"}</p>
          </div>
        </div>

        {/* Step Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
          {STEPS.map((label, i) => (
            <button key={i} type="button" onClick={() => setStep(i)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all border
                ${i === step ? "bg-bluetheme text-white border-bluetheme shadow-md" :
                  i < step ? "bg-white text-bluetheme border-blue-200" : "bg-white text-gray-400 border-gray-200"}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${i === step ? "bg-white/20" : i < step ? "bg-blue-50" : "bg-gray-100"}`}>
                {i < step ? <Check className="w-3 h-3" /> : i + 1}
              </span>
              {label}
            </button>
          ))}
        </div>

        {/* Form */}
        <Formik
          initialValues={initialValues}
          validationSchema={stepSchemas[step]}
          enableReinitialize
          onSubmit={(values) => {
            if (step < STEPS.length - 1) { setStep(step + 1); window.scrollTo({ top: 0, behavior: "smooth" }); }
            else save(values);
          }}
        >
          {({ values, setFieldValue }) => (
            <Form>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 mb-6">
                <h2 className="text-lg font-bold text-gray-900 mb-6" style={{ fontFamily: "Playfair Display, serif" }}>{STEPS[step]}</h2>
                {step === 0 && <Step1 values={values} setFieldValue={setFieldValue} />}
                {step === 1 && <Step2 values={values} />}
                {step === 2 && <Step3 values={values} setFieldValue={setFieldValue} />}
              </div>

              <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                <button type="button" onClick={() => step === 0 ? nav("/events") : setStep(step - 1)}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition">
                  <ChevronLeft className="w-4 h-4" /> {step === 0 ? "Cancel" : "Previous"}
                </button>
                <button type="submit" disabled={saving}
                  className="flex items-center gap-2 bg-bluetheme text-white px-8 py-3 rounded-xl text-sm font-semibold hover:bg-blue-800 transition shadow-lg shadow-bluetheme/20 disabled:opacity-60">
                  {step < STEPS.length - 1
                    ? <> Next <ChevronRight className="w-4 h-4" /> </>
                    : <> {saving ? "Saving..." : isEdit ? "Save Changes" : "Create Event"} <Save className="w-4 h-4" /></>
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

export default EventForm;
