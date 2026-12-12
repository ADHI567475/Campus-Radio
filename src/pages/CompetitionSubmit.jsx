
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Upload,
  FileVideo,
  FileAudio,
  FileImage,
  FileText,
  ShieldCheck,
  X,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const categories = [
  {
    name: "The Voice",
    description: "Singing, rap, beatboxing, mimicry and voice acting.",
    formats: ["audio", "video"],
  },
  {
    name: "The Movement",
    description: "Dance, choreography and creative movement.",
    formats: ["video"],
  },
  {
    name: "The Creator",
    description: "Art, photography, graphic design and editing.",
    formats: ["image", "video"],
  },
  {
    name: "The Writer",
    description: "Poetry, stories and creative writing.",
    formats: ["document", "image", "audio"],
  },
  {
    name: "The Performer",
    description: "Acting, comedy, magic and other performances.",
    formats: ["video", "audio"],
  },
  {
    name: "The Innovator",
    description: "Inventions, experiments and creative demonstrations.",
    formats: ["video", "image", "document"],
  },
];

const uploadRules = {
  video: {
    label: "Video",
    extensions: [".mp4", ".mov"],
    accept: ".mp4,.mov",
    maxSize: 100,
    description: "MP4 or MOV · Maximum 100 MB",
    icon: FileVideo,
  },
  audio: {
    label: "Audio",
    extensions: [".mp3", ".wav", ".m4a"],
    accept: ".mp3,.wav,.m4a",
    maxSize: 20,
    description: "MP3, WAV or M4A · Maximum 20 MB",
    icon: FileAudio,
  },
  image: {
    label: "Image",
    extensions: [".jpg", ".jpeg", ".png", ".webp"],
    accept: ".jpg,.jpeg,.png,.webp",
    maxSize: 10,
    description: "JPG, PNG or WEBP · Maximum 10 MB",
    icon: FileImage,
  },
  document: {
    label: "Document",
    extensions: [".pdf"],
    accept: ".pdf",
    maxSize: 10,
    description: "PDF · Maximum 10 MB",
    icon: FileText,
  },
};

const steps = ["Your details", "Category", "Your talent", "Review"];

function StepIndicator({ current }) {
  return (
    <div className="mb-10 grid grid-cols-4 gap-2">
      {steps.map((step, index) => (
        <div key={step}>
          <div
            className={`mb-2 h-1.5 rounded-full ${
              index <= current ? "bg-violet-500" : "bg-white/10"
            }`}
          />
          <p
            className={`text-[10px] sm:text-xs ${
              index === current ? "font-bold text-violet-300" : "text-zinc-500"
            }`}
          >
            {step}
          </p>
        </div>
      ))}
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-300">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-violet-500";

export default function CompetitionSubmit() {
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [participant, setParticipant] = useState({
    fullName: "",
    studentId: "",
    email: "",
    phone: "",
  });

  const [category, setCategory] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState(false);

  const selectedCategory = categories.find(
    (item) => item.name === category
  );

  const updateParticipant = (field, value) => {
    setParticipant((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const validateFile = (selectedFile, formats) => {
    if (!selectedFile) return "Please select a file.";

    const extension = "." + selectedFile.name.split(".").pop().toLowerCase();

    const matchingFormat = formats.find((format) =>
      uploadRules[format].extensions.includes(extension)
    );

    if (!matchingFormat) {
      return "This file format is not accepted for your selected category.";
    }

    const limit = uploadRules[matchingFormat].maxSize;

    if (selectedFile.size > limit * 1024 * 1024) {
      return `File size must not exceed ${limit} MB.`;
    }

    return "";
  };

  const validateStep = () => {
    setError("");

    if (step === 0) {
      if (
        !participant.fullName.trim() ||
        !participant.studentId.trim() ||
        !participant.email.trim() ||
        !participant.phone.trim()
      ) {
        setError("Please complete all participant details.");
        return false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(participant.email)) {
        setError("Please enter a valid email address.");
        return false;
      }

      if (!/^[0-9]{10}$/.test(participant.phone)) {
        setError("Enter a valid 10-digit mobile number.");
        return false;
      }

      return true;
    }

    if (step === 1 && !category) {
      setError("Please select one competition category.");
      return false;
    }

    if (step === 2) {
      if (!title.trim() || !description.trim()) {
        setError("Please enter your submission title and description.");
        return false;
      }

      const fileError = validateFile(file, selectedCategory.formats);

      if (fileError) {
        setError(fileError);
        return false;
      }

      return true;
    }

    if (step === 3 && !consent) {
      setError("Please confirm the declarations before continuing.");
      return false;
    }

    return true;
  };

  const nextStep = () => {
    if (!validateStep()) return;
    setStep((previous) => Math.min(previous + 1, 3));
  };

  const previousStep = () => {
    setError("");
    setStep((previous) => Math.max(previous - 1, 0));
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    const fileError = validateFile(
      selectedFile,
      selectedCategory.formats
    );

    if (fileError) {
      setFile(null);
      setError(fileError);
      event.target.value = "";
      return;
    }

    setError("");
    setFile(selectedFile);
  };

  const handleDemoSubmit = () => {
    if (!validateStep()) return;

    // Frontend demonstration only.
    // No information or file is sent to a server.
    setCompleted(true);
  };

  if (completed) {
    return (
      <main className="min-h-screen bg-[#080B14] px-5 pb-20 pt-36 text-white">
        <div className="mx-auto max-w-xl rounded-3xl border border-violet-400/20 bg-white/[0.03] p-8 text-center sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-500/15">
            <CheckCircle2 className="h-9 w-9 text-violet-300" />
          </div>

          <p className="mt-7 text-xs font-bold uppercase tracking-[0.3em] text-violet-300">
            Frontend demonstration
          </p>

          <h1 className="mt-4 text-3xl font-black">
            Submission flow completed!
          </h1>

          <p className="mt-4 text-sm leading-7 text-zinc-400">
            You've successfully tested the submission process for {category}.
            This is only a preview. No actual competition entry has been
            registered or sent to the backend.
          </p>

          <div className="mt-8 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-left text-sm text-amber-200">
            Demo mode: your information and selected file have not been saved.
            You will need to submit again when real registration opens.
          </div>

          <button
            onClick={() => navigate("/competitions")}
            className="mt-8 w-full rounded-xl bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-500"
          >
            Return to Competitions
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080B14] px-5 pb-24 pt-32 text-white sm:px-8">
      <div className="mx-auto max-w-3xl">

        <button
          onClick={() => navigate("/competitions")}
          className="mb-8 flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to Hidden Talent
        </button>

        <div className="mb-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-300">
            <Sparkles size={14} />
            PULSE / HIDDEN TALENT
          </div>

          <h1 className="text-3xl font-black tracking-tight sm:text-5xl">
            Your talent starts here.
          </h1>

          <p className="mt-4 text-sm leading-7 text-zinc-400">
            An individual talent submission for RGUKT Nuzvid students.
            Choose one category and let your work speak.
          </p>
        </div>

        <div className="mb-8 flex items-start gap-3 rounded-xl border border-violet-400/15 bg-violet-500/5 p-4">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-violet-300" />
          <p className="text-xs leading-6 text-zinc-400">
            Your personal details are intended for private eligibility
            verification. They will not be part of your public contestant
            profile. Actual privacy and verification controls will require
            backend implementation.
          </p>
        </div>

        <StepIndicator current={step} />

        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-8">

          {step === 0 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold">Your details</h2>
                <p className="mt-2 text-sm text-zinc-400">
                  Enter your RGUKT Nuzvid student details.
                </p>
              </div>

              <Field label="Full name">
                <input
                  className={inputClass}
                  placeholder="Your full name"
                  value={participant.fullName}
                  onChange={(e) =>
                    updateParticipant("fullName", e.target.value)
                  }
                />
              </Field>

              <Field label="Student ID / Roll number">
                <input
                  className={inputClass}
                  placeholder="Your college ID"
                  value={participant.studentId}
                  onChange={(e) =>
                    updateParticipant("studentId", e.target.value)
                  }
                />
              </Field>

              <Field label="Email address">
                <input
                  type="email"
                  className={inputClass}
                  placeholder="Your email address"
                  value={participant.email}
                  onChange={(e) =>
                    updateParticipant("email", e.target.value)
                  }
                />
              </Field>

              <Field label="Mobile number">
                <input
                  type="tel"
                  maxLength={10}
                  className={inputClass}
                  placeholder="10-digit mobile number"
                  value={participant.phone}
                  onChange={(e) =>
                    updateParticipant(
                      "phone",
                      e.target.value.replace(/\D/g, "")
                    )
                  }
                />
              </Field>

              <div className="rounded-xl bg-white/[0.03] p-4 text-xs leading-6 text-zinc-400">
                Eligibility is limited to RGUKT Nuzvid students. Student
                identity verification will be performed by the backend
                before real submissions are accepted.
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className="text-xl font-bold">Choose your category</h2>
              <p className="mt-2 text-sm text-zinc-400">
                You can participate in only one category.
              </p>

              <div className="mt-6 space-y-3">
                {categories.map((item) => (
                  <button
                    type="button"
                    key={item.name}
                    onClick={() => {
                      setCategory(item.name);
                      setFile(null);
                      setError("");
                    }}
                    className={`w-full rounded-xl border p-4 text-left transition ${
                      category === item.name
                        ? "border-violet-400 bg-violet-500/10"
                        : "border-white/10 bg-white/[0.02] hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-semibold">{item.name}</span>
                      <span
                        className={`h-4 w-4 rounded-full border ${
                          category === item.name
                            ? "border-violet-400 bg-violet-400"
                            : "border-zinc-500"
                        }`}
                      />
                    </div>

                    <p className="mt-2 text-xs leading-6 text-zinc-400">
                      {item.description}
                    </p>

                    <p className="mt-2 text-[11px] font-semibold text-violet-300">
                      Accepted: {item.formats.join(", ")}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold">Show us your talent</h2>
                <p className="mt-2 text-sm text-zinc-400">
                  Category: <span className="text-violet-300">{category}</span>
                </p>
              </div>

              <Field label="Submission title">
                <input
                  className={inputClass}
                  placeholder="Give your entry a title"
                  value={title}
                  maxLength={100}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </Field>

              <Field label="Describe your submission">
                <textarea
                  className={`${inputClass} min-h-32 resize-y`}
                  placeholder="Tell us briefly about your talent and submission..."
                  value={description}
                  maxLength={1000}
                  onChange={(e) => setDescription(e.target.value)}
                />
                <p className="mt-1 text-right text-xs text-zinc-500">
                  {description.length}/1000
                </p>
              </Field>

              <div>
                <label className="mb-3 block text-sm font-medium text-zinc-300">
                  Upload your work
                </label>

                <div className="mb-4 flex flex-wrap gap-2">
                  {selectedCategory.formats.map((format) => {
                    const Icon = uploadRules[format].icon;

                    return (
                      <span
                        key={format}
                        className="inline-flex items-center gap-2 rounded-lg bg-violet-500/10 px-3 py-2 text-xs text-violet-200"
                      >
                        <Icon size={14} />
                        {uploadRules[format].label}
                      </span>
                    );
                  })}
                </div>

                <div className="rounded-xl border border-dashed border-white/20 bg-white/[0.02] p-6 text-center">
                  <Upload className="mx-auto h-8 w-8 text-violet-300" />

                  <p className="mt-4 text-sm font-semibold">
                    Select your submission file
                  </p>

                  <p className="mt-2 text-xs leading-6 text-zinc-500">
                    {selectedCategory.formats
                      .map((format) => uploadRules[format].description)
                      .join(" · ")}
                  </p>

                  <input
                    id="talent-file"
                    type="file"
                    className="hidden"
                    accept={selectedCategory.formats
                      .map((format) => uploadRules[format].accept)
                      .join(",")}
                    onChange={handleFileChange}
                  />

                  <label
                    htmlFor="talent-file"
                    className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold transition hover:bg-violet-500"
                  >
                    <Upload size={16} />
                    Browse files
                  </label>
                </div>

                {file && (
                  <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-violet-400/20 bg-violet-500/5 p-4">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {file.name}
                      </p>
                      <p className="mt-1 text-xs text-zinc-500">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setFile(null)}
                      className="rounded-lg p-2 text-zinc-400 hover:bg-white/10 hover:text-white"
                      aria-label="Remove selected file"
                    >
                      <X size={18} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold">Review your entry</h2>
                <p className="mt-2 text-sm text-zinc-400">
                  Check your details before completing this demonstration.
                </p>
              </div>

              <div className="space-y-4 rounded-xl bg-white/[0.03] p-5">
                <div>
                  <p className="text-xs text-zinc-500">Participant</p>
                  <p className="mt-1 font-semibold">{participant.fullName}</p>
                </div>

                <div>
                  <p className="text-xs text-zinc-500">Student ID</p>
                  <p className="mt-1 text-sm">{participant.studentId}</p>
                </div>

                <div>
                  <p className="text-xs text-zinc-500">Email</p>
                  <p className="mt-1 text-sm">{participant.email}</p>
                </div>

                <div>
                  <p className="text-xs text-zinc-500">Category</p>
                  <p className="mt-1 font-semibold text-violet-300">{category}</p>
                </div>

                <div>
                  <p className="text-xs text-zinc-500">Entry title</p>
                  <p className="mt-1 text-sm">{title}</p>
                </div>

                <div>
                  <p className="text-xs text-zinc-500">Description</p>
                  <p className="mt-1 whitespace-pre-wrap text-sm text-zinc-300">
                    {description}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-zinc-500">Selected file</p>
                  <p className="mt-1 break-all text-sm">{file?.name}</p>
                </div>
              </div>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 p-4">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 accent-violet-500"
                />

                <span className="text-xs leading-6 text-zinc-400">
                  I confirm that this is my own individual submission, that
                  the information provided is accurate, and that I understand
                  the competition's anonymity and media-submission conditions.
                </span>
              </label>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mt-6 rounded-xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-300"
            >
              {error}
            </div>
          )}

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/10 pt-6">
            <button
              type="button"
              onClick={previousStep}
              disabled={step === 0}
              className="flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-zinc-300 transition hover:bg-white/5 disabled:invisible"
            >
              <ArrowLeft size={16} />
              Back
            </button>

            {step < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
              >
                Continue
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleDemoSubmit}
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
              >
                Complete demo
                <CheckCircle2 size={16} />
              </button>
            )}
          </div>
        </section>

        <p className="mt-6 text-center text-xs leading-6 text-zinc-600">
          DEMONSTRATION ONLY · Registration is not currently active.
        </p>
      </div>
    </main>
  );
}
