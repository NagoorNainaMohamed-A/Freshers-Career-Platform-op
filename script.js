const companies = [
  {name: "TCS", type: "service", package: "3-5", difficulty: "easy", link: "https://www.geeksforgeeks.org/tcs-nqt-preparation/"},
  {name: "Infosys", type: "service", package: "3-5", difficulty: "medium", link: "https://www.prepinsta.com/infosys/"},
  {name: "Wipro", type: "service", package: "3-5", difficulty: "medium", link: "https://www.prepinsta.com/wipro/"},
  {name: "Amazon", type: "product", package: "10+", difficulty: "hard", link: "https://www.interviewbit.com/amazon-interview-questions/"},
  {name: "Zoho", type: "product", package: "5-10", difficulty: "medium", link: "https://www.prepinsta.com/zoho/"},
  {name: "StartX", type: "startup", package: "5-10", difficulty: "easy", link: "https://leetcode.com/explore/"}
];

function findCompanies() {
  const type = document.getElementById("type").value;
  const pack = document.getElementById("package").value;
  const difficulty = document.getElementById("difficulty").value;

  const filtered = companies.filter(c => 
    c.type === type && c.package === pack && c.difficulty === difficulty
  );

  let output = "";
  if (filtered.length > 0) {
    filtered.forEach(c => {
      output += `
        <div class="company-card">
          <h4>${c.name}</h4>
          <p>Package: ${c.package} LPA</p>
          <p>Difficulty: ${c.difficulty}</p>
          <a href="${c.link}" target="_blank">Preparation Link</a>
        </div>
      `;
    });
  } else {
    output = "<p>No matching companies found. Try different filters.</p>";
  }

  document.getElementById("result").innerHTML = output;
}
