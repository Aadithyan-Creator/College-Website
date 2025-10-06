// List of pages with their URLs
const pages = [
    { 
        name: "About", 
        url: "pages/about.html",
        content: `Delton University is a premier institution committed to delivering excellence in higher education. 
                  Established with a vision to foster intellectual growth and societal contribution, our university combines rigorous academic programs with practical experiences to prepare students for leadership in their chosen fields.
                    Our mission is to cultivate knowledge, integrity, and professional competence among students, equipping them with the skills, creativity, and ethical foundation necessary to excel in a rapidly evolving global environment.
                    Our Vision: To be a globally recognized center of academic excellence that inspires innovation, fosters research, and nurtures responsible, skilled leaders for the challenges of the 21st century.
                    Our Mission includes delivering high-quality undergraduate and postgraduate programs, promoting research and innovation, encouraging holistic development, maintaining strong affiliations and industry partnerships, and instilling ethical values, critical thinking, and lifelong learning.
                    Campus & Facilities: Modern lecture halls, high-tech laboratories, comprehensive library, collaborative study spaces, advanced research centers, innovation hubs, entrepreneurship labs, access to international academic collaborations.
                    Faculty & Research: Highly qualified faculty, mentoring students, conducting pioneering research, facilitating industry collaborations.
                    Student Life & Support: Sports, cultural events, community service, leadership programs, career guidance, counseling, scholarships, mentorship, alumni networking.
                    Global Exposure: International partnerships, student exchange programs, global workshops, conferences.
                    Join Delton University to experience a dynamic academic environment, personal development, and preparation for successful national and international careers.`
    },
    { 
        name: "Courses", 
        url: "pages/courses.html",
        content: "All available courses: BSc, MSc, MCA, AI, Blockchain..." 
    },
    { 
        name: "Our Motto", 
        url: "pages/motto.html",
        content: "Our guiding principles, vision, excellence, integrity..." 
    },
    { 
        name: "Affiliations", 
        url: "pages/affiliations.html",
        content: "UGC, AICTE, NAAC accreditations, partner universities..." 
    }
];


// Get DOM elements
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

// Listen for input in search bar
searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().trim(); // Corrected
    searchResults.innerHTML = "";

    if (query === "") {
        searchResults.style.display = "none";
        return;
    }

    // Filter pages that match the query
    const filtered = pages.filter(page => 
        page.name.toLowerCase().includes(query) ||
        page.content.toLowerCase().includes(query)
    );

    if (filtered.length === 0) {
        searchResults.style.display = "none";
        return;
    }

    // Create dropdown results
    filtered.forEach(page => {
        const div = document.createElement("div");
        div.textContent = page.name;
        div.style.padding = "5px 10px";
        div.style.cursor = "pointer";

        // Redirect on click
        div.addEventListener("click", () => {
            window.location.href = page.url;
        });

        // Hover effect
        div.addEventListener("mouseover", () => {
            div.style.backgroundColor = "#f0f0f0";
        });
        div.addEventListener("mouseout", () => {
            div.style.backgroundColor = "#fff";
        });

        searchResults.appendChild(div);
    });

    searchResults.style.display = "block";
});

// Optional: hide results when clicking outside
document.addEventListener("click", (event) => {
    if (!searchResults.contains(event.target) && event.target !== searchInput) {
        searchResults.style.display = "none";
    }
});
