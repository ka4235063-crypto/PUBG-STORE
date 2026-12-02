const SUPABASE_URL = "https://nyzbekxflqsgodbywyol.supabase.co";

const SUPABASE_KEY = "sb_publishable_LqfBhAaCUN4N0erC7Dpfmg___nsPd_L";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("Supabase connected successfully!");

async function loadFiles() {
    const container = document.getElementById("file-container");

    if (!container) return;

    const { data, error } = await supabaseClient
        .from("files")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        container.textContent = "حدث خطأ أثناء تحميل الملفات";
        console.error("Supabase error:", error);
        return;
    }

    if (!data || data.length === 0) {
        container.textContent = "لا توجد ملفات حاليًا";
        return;
    }

    container.innerHTML = "";

    data.forEach(file => {
        const card = document.createElement("div");
        card.className = "file-card";

        const title = document.createElement("h3");
        title.textContent = file.title;

        const description = document.createElement("p");
        description.textContent = file.description || "";

        const version = document.createElement("span");
        version.textContent = "Version " + (file.version || "1.0");

        const link = document.createElement("a");
        link.href = file.linkjust_url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "download-btn";
        link.textContent = "Download";

        card.append(title, description, version, link);
        container.appendChild(card);
    });
}

loadFiles();