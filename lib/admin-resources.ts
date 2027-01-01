export type FieldType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "textarea"
  | "select"
  | "checkbox"
  | "date"
  | "relation"
  | "image";

export type FieldOption = {
  value: string;
  label: string;
};

export type RelationConfig = {
  table: string;
  valueColumn: string;
  labelColumn: string;
  alias: string;
};

export type FieldConfig = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  defaultValue?: string | number | boolean;
  placeholder?: string;
  help?: string;
  options?: FieldOption[];
  relation?: RelationConfig;
  colSpan?: 6 | 12;
  rows?: number;
  section?: string;
  uploadFolder?: string;
};

export type ColumnConfig = {
  key: string;
  label: string;
  type?: "text" | "badge" | "image" | "date" | "boolean" | "relation" | "truncate";
  relationAlias?: string;
};

export type ResourceConfig = {
  slug: string;
  table: string;
  label: string;
  singular: string;
  icon: string;
  group:
    | "Hospital Management"
    | "Content Management"
    | "Blog & Media"
    | "Recruitment & Leads"
    | "Administration";
  description: string;
  orderBy: string;
  orderDir: "ASC" | "DESC";
  searchable: string[];
  columns: ColumnConfig[];
  fields: FieldConfig[];
  passwordField?: string;
  excludeFromSelect?: string[];
  hasTimestamps?: boolean;
};

const ACTIVE_INACTIVE_OPTIONS: FieldOption[] = [
  { value: "ACTIVE", label: "Active" },
  { value: "INACTIVE", label: "Inactive" },
];

export const ADMIN_RESOURCES: ResourceConfig[] = [
  // ================= HOSPITAL MANAGEMENT =================
  {
    slug: "departments",
    table: "departments",
    label: "Departments",
    singular: "Department",
    icon: "layers",
    group: "Hospital Management",
    description: "Manage clinical departments, HODs, bed capacity, and images.",
    orderBy: "createdAt",
    orderDir: "DESC",
    searchable: ["name", "code", "title", "hodName"],
    columns: [
      { key: "image", label: "Image", type: "image" },
      { key: "name", label: "Department", type: "text" },
      { key: "code", label: "Code", type: "text" },
      { key: "hodName", label: "HOD", type: "text" },
      { key: "totalBeds", label: "Beds", type: "text" },
      { key: "status", label: "Status", type: "badge" },
    ],
    fields: [
      { name: "name", label: "Department Name", type: "text", required: true, colSpan: 6, section: "Basic Info" },
      { name: "code", label: "Code", type: "text", placeholder: "e.g. CARD", colSpan: 6, section: "Basic Info" },
      { name: "title", label: "Display Title", type: "text", colSpan: 6, section: "Basic Info" },
      { name: "hodName", label: "Head of Department", type: "text", colSpan: 6, section: "Basic Info" },
      { name: "totalBeds", label: "Total Beds", type: "number", defaultValue: 0, colSpan: 6, section: "Details" },
      { name: "status", label: "Status", type: "select", options: ACTIVE_INACTIVE_OPTIONS, defaultValue: "ACTIVE", colSpan: 6, section: "Details" },
      { name: "image", label: "Image URL", type: "text", placeholder: "/assets/images/specialities/...", colSpan: 12, section: "Details" },
      { name: "description", label: "Description", type: "textarea", rows: 4, colSpan: 12, section: "Details" },
    ],
  },
  {
    slug: "doctors",
    table: "doctors",
    label: "Doctors",
    singular: "Doctor",
    icon: "user-plus",
    group: "Hospital Management",
    description: "Manage consultants, specialties, OPD schedules, and profiles.",
    orderBy: "createdAt",
    orderDir: "DESC",
    searchable: ["name", "email", "specialty", "qualification", "regNo"],
    columns: [
      { key: "avatar", label: "Photo", type: "image" },
      { key: "name", label: "Name", type: "text" },
      { key: "specialty", label: "Specialty", type: "text" },
      { key: "departmentId", label: "Department", type: "relation", relationAlias: "departmentName" },
      { key: "experience", label: "Experience", type: "text" },
      { key: "status", label: "Status", type: "badge" },
    ],
    fields: [
      { name: "name", label: "Full Name", type: "text", required: true, colSpan: 6, section: "Basic Info" },
      { name: "email", label: "Email", type: "email", required: true, colSpan: 6, section: "Basic Info" },
      { name: "phone", label: "Phone", type: "text", colSpan: 6, section: "Basic Info" },
      { name: "appointmentPhone", label: "Appointment Phone", type: "text", colSpan: 6, section: "Basic Info" },
      {
        name: "departmentId",
        label: "Department",
        type: "relation",
        required: true,
        relation: { table: "departments", valueColumn: "id", labelColumn: "name", alias: "departmentName" },
        colSpan: 6,
        section: "Credentials",
      },
      { name: "specialty", label: "Specialty", type: "text", required: true, colSpan: 6, section: "Credentials" },
      { name: "qualification", label: "Qualification", type: "text", colSpan: 6, section: "Credentials" },
      { name: "regNo", label: "Registration No.", type: "text", colSpan: 6, section: "Credentials" },
      { name: "experience", label: "Experience", type: "text", colSpan: 6, section: "Credentials" },
      { name: "languages", label: "Languages", type: "text", colSpan: 6, section: "Credentials" },
      { name: "designation", label: "Designation", type: "text", colSpan: 6, section: "Profile" },
      { name: "hospital", label: "Hospital / Unit", type: "text", colSpan: 6, section: "Profile" },
      { name: "specialization", label: "Specialization", type: "text", colSpan: 6, section: "Profile" },
      { name: "opdSchedule", label: "OPD Schedule", type: "text", colSpan: 6, section: "Profile" },
      { name: "avatar", label: "Avatar URL", type: "text", defaultValue: "/assets/images/users/avatar-2.jpg", colSpan: 6, section: "Profile" },
      { name: "status", label: "Status", type: "select", options: ACTIVE_INACTIVE_OPTIONS, defaultValue: "ACTIVE", colSpan: 6, section: "Profile" },
      { name: "education", label: "Education", type: "textarea", rows: 3, colSpan: 12, section: "Extended Bio" },
      { name: "areaOfExpertise", label: "Area of Expertise", type: "textarea", rows: 3, colSpan: 12, section: "Extended Bio" },
      { name: "availability", label: "Availability (JSON/Text)", type: "textarea", rows: 2, colSpan: 12, section: "Extended Bio" },
      { name: "description", label: "Description", type: "textarea", rows: 4, colSpan: 12, section: "Extended Bio" },
    ],
  },
  {
    slug: "patients",
    table: "patients",
    label: "Patients",
    singular: "Patient",
    icon: "users",
    group: "Hospital Management",
    description: "Manage registered OPD/IPD patient records and bed assignments.",
    orderBy: "createdAt",
    orderDir: "DESC",
    searchable: ["uhid", "name", "phone", "email", "wardNumber"],
    columns: [
      { key: "uhid", label: "UHID", type: "text" },
      { key: "name", label: "Patient Name", type: "text" },
      { key: "phone", label: "Phone", type: "text" },
      { key: "age", label: "Age", type: "text" },
      { key: "admissionType", label: "Type", type: "badge" },
      { key: "status", label: "Status", type: "badge" },
    ],
    fields: [
      { name: "uhid", label: "UHID", type: "text", required: true, placeholder: "e.g. TMH-2027-001", colSpan: 6, section: "Identity" },
      { name: "name", label: "Full Name", type: "text", required: true, colSpan: 6, section: "Identity" },
      { name: "phone", label: "Phone", type: "text", required: true, colSpan: 6, section: "Identity" },
      { name: "email", label: "Email", type: "email", colSpan: 6, section: "Identity" },
      { name: "age", label: "Age", type: "number", required: true, colSpan: 6, section: "Clinical Info" },
      {
        name: "gender",
        label: "Gender",
        type: "select",
        required: true,
        options: [
          { value: "Male", label: "Male" },
          { value: "Female", label: "Female" },
          { value: "Other", label: "Other" },
        ],
        defaultValue: "Male",
        colSpan: 6,
        section: "Clinical Info",
      },
      { name: "bloodGroup", label: "Blood Group", type: "text", placeholder: "e.g. O+", colSpan: 6, section: "Clinical Info" },
      { name: "emergencyContact", label: "Emergency Contact", type: "text", colSpan: 6, section: "Clinical Info" },
      {
        name: "admissionType",
        label: "Admission Type",
        type: "select",
        options: [
          { value: "OPD", label: "OPD" },
          { value: "IPD", label: "IPD" },
          { value: "EMERGENCY", label: "Emergency" },
        ],
        defaultValue: "OPD",
        colSpan: 6,
        section: "Admission",
      },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "ACTIVE", label: "Active" },
          { value: "DISCHARGED", label: "Discharged" },
          { value: "INACTIVE", label: "Inactive" },
        ],
        defaultValue: "ACTIVE",
        colSpan: 6,
        section: "Admission",
      },
      { name: "wardNumber", label: "Ward Number", type: "text", colSpan: 6, section: "Admission" },
      { name: "bedNumber", label: "Bed Number", type: "text", colSpan: 6, section: "Admission" },
      { name: "address", label: "Address", type: "textarea", rows: 3, colSpan: 12, section: "Admission" },
    ],
  },
  {
    slug: "appointments",
    table: "appointments",
    label: "Appointments",
    singular: "Appointment",
    icon: "calendar",
    group: "Hospital Management",
    description: "Schedule and track OPD and specialist appointments.",
    orderBy: "appointmentDate",
    orderDir: "DESC",
    searchable: ["tokenNumber", "timeSlot", "type", "symptoms"],
    columns: [
      { key: "tokenNumber", label: "Token", type: "text" },
      { key: "patientId", label: "Patient", type: "relation", relationAlias: "patientName" },
      { key: "doctorId", label: "Doctor", type: "relation", relationAlias: "doctorName" },
      { key: "departmentId", label: "Department", type: "relation", relationAlias: "departmentName" },
      { key: "appointmentDate", label: "Date", type: "date" },
      { key: "status", label: "Status", type: "badge" },
    ],
    fields: [
      { name: "tokenNumber", label: "Token Number", type: "text", required: true, placeholder: "e.g. APT-001", colSpan: 6, section: "Booking" },
      {
        name: "patientId",
        label: "Patient",
        type: "relation",
        required: true,
        relation: { table: "patients", valueColumn: "id", labelColumn: "name", alias: "patientName" },
        colSpan: 6,
        section: "Booking",
      },
      {
        name: "doctorId",
        label: "Doctor",
        type: "relation",
        required: true,
        relation: { table: "doctors", valueColumn: "id", labelColumn: "name", alias: "doctorName" },
        colSpan: 6,
        section: "Booking",
      },
      {
        name: "departmentId",
        label: "Department",
        type: "relation",
        required: true,
        relation: { table: "departments", valueColumn: "id", labelColumn: "name", alias: "departmentName" },
        colSpan: 6,
        section: "Booking",
      },
      { name: "appointmentDate", label: "Appointment Date", type: "date", required: true, colSpan: 6, section: "Schedule" },
      { name: "timeSlot", label: "Time Slot", type: "text", required: true, placeholder: "e.g. 10:30 AM", colSpan: 6, section: "Schedule" },
      {
        name: "type",
        label: "Type",
        type: "select",
        options: [
          { value: "GENERAL_OPD", label: "General OPD" },
          { value: "FOLLOW_UP", label: "Follow Up" },
          { value: "EMERGENCY", label: "Emergency" },
          { value: "TELECONSULT", label: "Teleconsult" },
        ],
        defaultValue: "GENERAL_OPD",
        colSpan: 6,
        section: "Schedule",
      },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "CONFIRMED", label: "Confirmed" },
          { value: "PENDING", label: "Pending" },
          { value: "COMPLETED", label: "Completed" },
          { value: "CANCELLED", label: "Cancelled" },
        ],
        defaultValue: "CONFIRMED",
        colSpan: 6,
        section: "Schedule",
      },
      { name: "symptoms", label: "Symptoms", type: "textarea", rows: 3, colSpan: 12, section: "Notes" },
      { name: "notes", label: "Doctor / Staff Notes", type: "textarea", rows: 3, colSpan: 12, section: "Notes" },
    ],
  },

  // ================= CONTENT MANAGEMENT =================
  {
    slug: "banners",
    table: "banners",
    label: "Banners",
    singular: "Banner",
    icon: "image",
    group: "Content Management",
    description: "Manage hero sliders and promotional banners across web and mobile.",
    orderBy: "order",
    orderDir: "ASC",
    searchable: ["title", "subtitle", "type", "deviceTarget"],
    columns: [
      { key: "imageUrl", label: "Banner", type: "image" },
      { key: "title", label: "Title", type: "text" },
      { key: "deviceTarget", label: "Device", type: "badge" },
      { key: "order", label: "Order", type: "text" },
      { key: "dimensions", label: "Dimensions", type: "text" },
      { key: "status", label: "Status", type: "badge" },
    ],
    fields: [
      { name: "title", label: "Title", type: "text", required: true, colSpan: 6 },
      {
        name: "type",
        label: "Banner Type",
        type: "select",
        options: [
          { value: "WITH_DESCRIPTION", label: "With Description" },
          { value: "IMAGE_ONLY", label: "Image Only" },
        ],
        defaultValue: "WITH_DESCRIPTION",
        colSpan: 6,
      },
      {
        name: "deviceTarget",
        label: "Device Target",
        type: "select",
        options: [
          { value: "WEB", label: "Web" },
          { value: "MOBILE", label: "Mobile" },
          { value: "BOTH", label: "Both" },
        ],
        defaultValue: "WEB",
        colSpan: 6,
      },
      { name: "dimensions", label: "Dimensions", type: "text", defaultValue: "1521px × 700px", colSpan: 6 },
      { name: "order", label: "Sort Order", type: "number", defaultValue: 1, colSpan: 6 },
      { name: "status", label: "Status", type: "select", options: ACTIVE_INACTIVE_OPTIONS, defaultValue: "ACTIVE", colSpan: 6 },
      {
        name: "imageUrl",
        label: "Image URL",
        type: "image",
        required: true,
        uploadFolder: "banners",
        placeholder: "Browse an image or paste /assets/images/banner/...",
        help: "PNG, JPG, WEBP, GIF, or AVIF (max 5 MB).",
        colSpan: 12,
      },
      { name: "subtitle", label: "Subtitle", type: "textarea", rows: 3, colSpan: 12 },
    ],
  },
  {
    slug: "menus",
    table: "menus",
    label: "Menus",
    singular: "Menu Item",
    icon: "menu",
    group: "Content Management",
    description: "Manage header mega-menus, footer columns, and navigation links.",
    orderBy: "order",
    orderDir: "ASC",
    searchable: ["title", "slug", "url", "type"],
    columns: [
      { key: "title", label: "Title", type: "text" },
      { key: "url", label: "URL", type: "text" },
      { key: "type", label: "Type", type: "badge" },
      { key: "order", label: "Order", type: "text" },
      { key: "showHeader", label: "Header", type: "boolean" },
      { key: "showFooter", label: "Footer", type: "boolean" },
      { key: "status", label: "Status", type: "badge" },
    ],
    fields: [
      { name: "title", label: "Menu Title", type: "text", required: true, colSpan: 6, section: "Basic Info" },
      { name: "slug", label: "Slug", type: "text", colSpan: 6, section: "Basic Info" },
      { name: "url", label: "URL", type: "text", defaultValue: "#", colSpan: 6, section: "Basic Info" },
      {
        name: "type",
        label: "Menu Type",
        type: "select",
        options: [
          { value: "MEGAMENU", label: "Megamenu" },
          { value: "DROPDOWN", label: "Dropdown" },
          { value: "LINK", label: "Single Link" },
        ],
        defaultValue: "MEGAMENU",
        colSpan: 6,
        section: "Basic Info",
      },
      { name: "badge", label: "Badge Text", type: "text", colSpan: 6, section: "Display" },
      { name: "icon", label: "Icon Class", type: "text", colSpan: 6, section: "Display" },
      { name: "order", label: "Sort Order", type: "number", defaultValue: 1, colSpan: 6, section: "Display" },
      { name: "parentId", label: "Parent Menu ID", type: "text", colSpan: 6, section: "Display" },
      { name: "showHeader", label: "Show in Header", type: "checkbox", defaultValue: true, colSpan: 6, section: "Placement" },
      { name: "showFooter", label: "Show in Footer", type: "checkbox", defaultValue: false, colSpan: 6, section: "Placement" },
      { name: "showOtherLink", label: "Show in Other Links", type: "checkbox", defaultValue: false, colSpan: 6, section: "Placement" },
      { name: "status", label: "Status", type: "select", options: ACTIVE_INACTIVE_OPTIONS, defaultValue: "ACTIVE", colSpan: 6, section: "Placement" },
      { name: "colA", label: "Column A (JSON/HTML)", type: "textarea", rows: 3, colSpan: 6, section: "Mega Menu Columns" },
      { name: "colB", label: "Column B (JSON/HTML)", type: "textarea", rows: 3, colSpan: 6, section: "Mega Menu Columns" },
      { name: "colC", label: "Column C (JSON/HTML)", type: "textarea", rows: 3, colSpan: 6, section: "Mega Menu Columns" },
      { name: "colD", label: "Column D (JSON/HTML)", type: "textarea", rows: 3, colSpan: 6, section: "Mega Menu Columns" },
    ],
  },
  {
    slug: "page-contents",
    table: "page_contents",
    label: "Page Contents",
    singular: "Page Content",
    icon: "file-text",
    group: "Content Management",
    description: "Manage dynamic page blocks, titles, hero images, and body copy.",
    orderBy: "createdAt",
    orderDir: "DESC",
    searchable: ["slug", "title", "subtitle"],
    columns: [
      { key: "heroImage", label: "Hero", type: "image" },
      { key: "title", label: "Title", type: "text" },
      { key: "slug", label: "Slug", type: "text" },
      { key: "status", label: "Status", type: "badge" },
      { key: "updatedAt", label: "Updated", type: "date" },
    ],
    fields: [
      { name: "title", label: "Title", type: "text", required: true, colSpan: 6 },
      { name: "slug", label: "Slug", type: "text", required: true, placeholder: "e.g. about-us", colSpan: 6 },
      { name: "subtitle", label: "Subtitle", type: "text", colSpan: 6 },
      { name: "status", label: "Status", type: "select", options: ACTIVE_INACTIVE_OPTIONS, defaultValue: "ACTIVE", colSpan: 6 },
      { name: "heroImage", label: "Hero Image URL", type: "text", colSpan: 12 },
      { name: "content", label: "Content (HTML / Text)", type: "textarea", required: true, rows: 8, colSpan: 12 },
    ],
  },
  {
    slug: "health-packages",
    table: "health_packages",
    label: "Health Packages",
    singular: "Health Package",
    icon: "package",
    group: "Content Management",
    description: "Manage preventive health check-up packages and pricing.",
    orderBy: "createdAt",
    orderDir: "DESC",
    searchable: ["title", "price", "offerText", "shortDescription"],
    columns: [
      { key: "image", label: "Image", type: "image" },
      { key: "title", label: "Package Title", type: "text" },
      { key: "price", label: "Price", type: "text" },
      { key: "offerText", label: "Offer", type: "text" },
      { key: "status", label: "Status", type: "badge" },
    ],
    fields: [
      { name: "title", label: "Package Title", type: "text", required: true, colSpan: 6 },
      { name: "price", label: "Price", type: "text", placeholder: "e.g. ₹2,999", colSpan: 6 },
      { name: "offerText", label: "Offer Text", type: "text", placeholder: "e.g. 20% Off", colSpan: 6 },
      { name: "status", label: "Status", type: "select", options: ACTIVE_INACTIVE_OPTIONS, defaultValue: "ACTIVE", colSpan: 6 },
      { name: "image", label: "Image URL", type: "text", colSpan: 12 },
      { name: "shortDescription", label: "Short Description", type: "textarea", rows: 3, colSpan: 12 },
      { name: "longDescription", label: "Long Description / Inclusions", type: "textarea", rows: 6, colSpan: 12 },
    ],
  },

  // ================= BLOG & MEDIA =================
  {
    slug: "blog-posts",
    table: "blog_posts",
    label: "Blog Posts",
    singular: "Blog Post",
    icon: "book-open",
    group: "Blog & Media",
    description: "Create and publish articles with SEO, OpenGraph, and schema settings.",
    orderBy: "createdAt",
    orderDir: "DESC",
    searchable: ["title", "slug", "authorName", "tags"],
    columns: [
      { key: "featuredImage", label: "Image", type: "image" },
      { key: "title", label: "Title", type: "truncate" },
      { key: "categoryId", label: "Category", type: "relation", relationAlias: "categoryName" },
      { key: "authorName", label: "Author", type: "text" },
      { key: "status", label: "Status", type: "badge" },
      { key: "createdAt", label: "Created", type: "date" },
    ],
    fields: [
      { name: "title", label: "Title", type: "text", required: true, colSpan: 6, section: "Content" },
      { name: "slug", label: "Slug", type: "text", required: true, colSpan: 6, section: "Content" },
      {
        name: "categoryId",
        label: "Category",
        type: "relation",
        relation: { table: "blog_categories", valueColumn: "id", labelColumn: "name", alias: "categoryName" },
        colSpan: 6,
        section: "Content",
      },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "PUBLISHED", label: "Published" },
          { value: "DRAFT", label: "Draft" },
          { value: "SCHEDULED", label: "Scheduled" },
        ],
        defaultValue: "PUBLISHED",
        colSpan: 6,
        section: "Content",
      },
      { name: "shortExcerpt", label: "Short Excerpt", type: "textarea", rows: 2, colSpan: 12, section: "Content" },
      { name: "fullContent", label: "Full Content (HTML)", type: "textarea", required: true, rows: 8, colSpan: 12, section: "Content" },
      { name: "featuredImage", label: "Featured Image URL", type: "text", colSpan: 6, section: "Media & Author" },
      { name: "imageAltText", label: "Image Alt Text", type: "text", colSpan: 6, section: "Media & Author" },
      { name: "videoType", label: "Video Type", type: "select", options: [{ value: "YOUTUBE", label: "YouTube" }, { value: "MP4", label: "MP4" }], defaultValue: "YOUTUBE", colSpan: 6, section: "Media & Author" },
      { name: "videoUrl", label: "Video URL", type: "text", colSpan: 6, section: "Media & Author" },
      { name: "authorType", label: "Author Type", type: "select", options: [{ value: "DOCTOR", label: "Doctor" }, { value: "STAFF", label: "Staff" }], defaultValue: "DOCTOR", colSpan: 6, section: "Media & Author" },
      { name: "authorName", label: "Author Name", type: "text", colSpan: 6, section: "Media & Author" },
      { name: "doctorId", label: "Doctor ID", type: "text", colSpan: 6, section: "Media & Author" },
      { name: "readTime", label: "Read Time", type: "text", defaultValue: "5 min read", colSpan: 6, section: "Media & Author" },
      { name: "tags", label: "Tags (comma-separated)", type: "text", colSpan: 6, section: "Media & Author" },
      { name: "sortOrder", label: "Sort Order", type: "number", defaultValue: 1, colSpan: 6, section: "Media & Author" },
      { name: "publishImmediately", label: "Publish Immediately", type: "checkbox", defaultValue: true, colSpan: 6, section: "Publishing" },
      { name: "tableOfContents", label: "Show Table of Contents", type: "checkbox", defaultValue: true, colSpan: 6, section: "Publishing" },
      { name: "scheduledDate", label: "Scheduled Date", type: "date", colSpan: 6, section: "Publishing" },
      { name: "seoMetaTitle", label: "SEO Meta Title", type: "text", colSpan: 6, section: "SEO & Social" },
      { name: "seoMetaDescription", label: "SEO Meta Description", type: "textarea", rows: 2, colSpan: 12, section: "SEO & Social" },
      { name: "keywords", label: "SEO Keywords", type: "text", colSpan: 6, section: "SEO & Social" },
      { name: "canonicalUrl", label: "Canonical URL", type: "text", colSpan: 6, section: "SEO & Social" },
      { name: "ogTitle", label: "OG Title", type: "text", colSpan: 6, section: "SEO & Social" },
      { name: "ogType", label: "OG Type", type: "text", defaultValue: "article", colSpan: 6, section: "SEO & Social" },
      { name: "ogDescription", label: "OG Description", type: "textarea", rows: 2, colSpan: 12, section: "SEO & Social" },
      { name: "ogImage", label: "OG Image URL", type: "text", colSpan: 6, section: "SEO & Social" },
      { name: "ogCanonicalUrl", label: "OG Canonical URL", type: "text", colSpan: 6, section: "SEO & Social" },
      { name: "twitterCardType", label: "Twitter Card Type", type: "text", defaultValue: "summary_large_image", colSpan: 6, section: "SEO & Social" },
      { name: "twitterTitle", label: "Twitter Title", type: "text", colSpan: 6, section: "SEO & Social" },
      { name: "twitterDescription", label: "Twitter Description", type: "textarea", rows: 2, colSpan: 12, section: "SEO & Social" },
      { name: "twitterImage", label: "Twitter Image URL", type: "text", colSpan: 6, section: "SEO & Social" },
      { name: "schemaType", label: "Schema Type", type: "text", defaultValue: "BlogPosting", colSpan: 6, section: "SEO & Social" },
      { name: "customJsonLd", label: "Custom JSON-LD", type: "textarea", rows: 3, colSpan: 12, section: "SEO & Social" },
      { name: "customJs", label: "Custom JS", type: "textarea", rows: 2, colSpan: 12, section: "SEO & Social" },
      { name: "googleNoScript", label: "Google NoScript", type: "textarea", rows: 2, colSpan: 12, section: "SEO & Social" },
    ],
  },
  {
    slug: "blog-categories",
    table: "blog_categories",
    label: "Blog Categories",
    singular: "Blog Category",
    icon: "folder",
    group: "Blog & Media",
    description: "Organize blog posts into categories.",
    orderBy: "createdAt",
    orderDir: "DESC",
    searchable: ["name", "slug"],
    columns: [
      { key: "name", label: "Name", type: "text" },
      { key: "slug", label: "Slug", type: "text" },
      { key: "status", label: "Status", type: "badge" },
      { key: "createdAt", label: "Created", type: "date" },
    ],
    fields: [
      { name: "name", label: "Category Name", type: "text", required: true, colSpan: 6 },
      { name: "slug", label: "Slug", type: "text", colSpan: 6 },
      { name: "status", label: "Status", type: "select", options: ACTIVE_INACTIVE_OPTIONS, defaultValue: "ACTIVE", colSpan: 6 },
    ],
  },
  {
    slug: "blog-tags",
    table: "blog_tags",
    label: "Blog Tags",
    singular: "Blog Tag",
    icon: "tag",
    group: "Blog & Media",
    description: "Manage tags for filtering and organizing health articles.",
    orderBy: "createdAt",
    orderDir: "DESC",
    searchable: ["name", "slug"],
    columns: [
      { key: "name", label: "Name", type: "text" },
      { key: "slug", label: "Slug", type: "text" },
      { key: "status", label: "Status", type: "badge" },
      { key: "createdAt", label: "Created", type: "date" },
    ],
    fields: [
      { name: "name", label: "Tag Name", type: "text", required: true, colSpan: 6 },
      { name: "slug", label: "Slug", type: "text", colSpan: 6 },
      { name: "status", label: "Status", type: "select", options: ACTIVE_INACTIVE_OPTIONS, defaultValue: "ACTIVE", colSpan: 6 },
    ],
  },

  // ================= RECRUITMENT & LEADS =================
  {
    slug: "career-jobs",
    table: "career_jobs",
    label: "Career Jobs",
    singular: "Job Posting",
    icon: "briefcase",
    group: "Recruitment & Leads",
    description: "Manage open positions shown on the careers page.",
    orderBy: "createdAt",
    orderDir: "DESC",
    searchable: ["title", "department", "location", "type"],
    columns: [
      { key: "title", label: "Job Title", type: "text" },
      { key: "department", label: "Department", type: "text" },
      { key: "location", label: "Location", type: "text" },
      { key: "type", label: "Type", type: "text" },
      { key: "experience", label: "Experience", type: "text" },
      { key: "status", label: "Status", type: "badge" },
    ],
    fields: [
      { name: "title", label: "Job Title", type: "text", required: true, colSpan: 6 },
      { name: "department", label: "Department", type: "text", required: true, colSpan: 6 },
      { name: "location", label: "Location", type: "text", defaultValue: "Durgapur, WB", colSpan: 6 },
      {
        name: "type",
        label: "Employment Type",
        type: "select",
        options: [
          { value: "Full-Time", label: "Full-Time" },
          { value: "Part-Time", label: "Part-Time" },
          { value: "Contract", label: "Contract" },
          { value: "Internship", label: "Internship" },
        ],
        defaultValue: "Full-Time",
        colSpan: 6,
      },
      { name: "experience", label: "Experience", type: "text", defaultValue: "1-5 Years", colSpan: 6 },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "ACTIVE", label: "Active" },
          { value: "CLOSED", label: "Closed" },
          { value: "DRAFT", label: "Draft" },
        ],
        defaultValue: "ACTIVE",
        colSpan: 6,
      },
      { name: "summary", label: "Job Summary", type: "textarea", required: true, rows: 4, colSpan: 12 },
      { name: "requirements", label: "Requirements", type: "textarea", rows: 4, colSpan: 12 },
    ],
  },
  {
    slug: "inquiries",
    table: "inquiries",
    label: "Inquiries",
    singular: "Inquiry",
    icon: "mail",
    group: "Recruitment & Leads",
    description: "Review contact enquiries, international requests, and callbacks.",
    orderBy: "createdAt",
    orderDir: "DESC",
    searchable: ["name", "phone", "email", "type", "department", "subject"],
    columns: [
      { key: "name", label: "Name", type: "text" },
      { key: "type", label: "Type", type: "badge" },
      { key: "phone", label: "Phone", type: "text" },
      { key: "department", label: "Department", type: "text" },
      { key: "status", label: "Status", type: "badge" },
      { key: "createdAt", label: "Received", type: "date" },
    ],
    fields: [
      {
        name: "type",
        label: "Inquiry Type",
        type: "select",
        required: true,
        options: [
          { value: "CONTACT", label: "Contact" },
          { value: "CALLBACK", label: "Callback" },
          { value: "INTERNATIONAL", label: "International Patient" },
          { value: "HEALTH_PACKAGE", label: "Health Package" },
          { value: "CAREER", label: "Career" },
          { value: "FEEDBACK", label: "Feedback" },
        ],
        defaultValue: "CONTACT",
        colSpan: 6,
      },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "NEW", label: "New" },
          { value: "IN_PROGRESS", label: "In Progress" },
          { value: "RESOLVED", label: "Resolved" },
          { value: "CLOSED", label: "Closed" },
        ],
        defaultValue: "NEW",
        colSpan: 6,
      },
      { name: "name", label: "Name", type: "text", required: true, colSpan: 6 },
      { name: "phone", label: "Phone", type: "text", required: true, colSpan: 6 },
      { name: "email", label: "Email", type: "email", colSpan: 6 },
      { name: "country", label: "Country", type: "text", colSpan: 6 },
      { name: "department", label: "Department", type: "text", colSpan: 6 },
      { name: "subject", label: "Subject", type: "text", colSpan: 6 },
      { name: "referenceId", label: "Reference ID", type: "text", colSpan: 6 },
      { name: "preferredDate", label: "Preferred Date", type: "text", colSpan: 6 },
      { name: "message", label: "Message", type: "textarea", rows: 4, colSpan: 12 },
    ],
  },

  // ================= ADMINISTRATION =================
  {
    slug: "admins",
    table: "admins",
    label: "Admins",
    singular: "Admin User",
    icon: "shield",
    group: "Administration",
    description: "Manage admin accounts, roles, and access status.",
    orderBy: "createdAt",
    orderDir: "DESC",
    searchable: ["name", "email", "role", "phone"],
    passwordField: "password",
    excludeFromSelect: ["password"],
    columns: [
      { key: "avatar", label: "Avatar", type: "image" },
      { key: "name", label: "Name", type: "text" },
      { key: "email", label: "Email", type: "text" },
      { key: "role", label: "Role", type: "badge" },
      { key: "status", label: "Status", type: "badge" },
      { key: "lastLogin", label: "Last Login", type: "date" },
    ],
    fields: [
      { name: "name", label: "Full Name", type: "text", required: true, colSpan: 6 },
      { name: "email", label: "Email Address", type: "email", required: true, colSpan: 6 },
      {
        name: "password",
        label: "Password",
        type: "password",
        help: "Required when creating a new admin. Leave blank when editing to keep existing password.",
        colSpan: 6,
      },
      {
        name: "role",
        label: "Role",
        type: "select",
        options: [
          { value: "SUPER_ADMIN", label: "Super Admin" },
          { value: "ADMIN", label: "Admin" },
          { value: "EDITOR", label: "Editor" },
          { value: "RECEPTIONIST", label: "Receptionist" },
        ],
        defaultValue: "SUPER_ADMIN",
        colSpan: 6,
      },
      { name: "phone", label: "Phone", type: "text", colSpan: 6 },
      { name: "status", label: "Status", type: "select", options: ACTIVE_INACTIVE_OPTIONS, defaultValue: "ACTIVE", colSpan: 6 },
      { name: "avatar", label: "Avatar URL", type: "text", defaultValue: "/admin-assets/images/users/avatar-1.jpg", colSpan: 12 },
    ],
  },
];

export const RESOURCE_MAP: Record<string, ResourceConfig> = Object.fromEntries(
  ADMIN_RESOURCES.map((r) => [r.slug, r])
);

export const SIDEBAR_GROUPS: Array<ResourceConfig["group"]> = [
  "Hospital Management",
  "Content Management",
  "Blog & Media",
  "Recruitment & Leads",
  "Administration",
];
