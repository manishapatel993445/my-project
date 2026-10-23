const CITIES = [
  "agra","ahmedabad","ajmer","aligarh","amritsar","andheri","bhopal","bhubaneswar",
  "bangalore","chandigarh","chennai","coimbatore","daman","dehradun","delhi",
  "ghaziabad","goa","gurgaon","guwahati","hyderabad","indore","jaipur","jalandhar",
  "jodhpur","kanpur","kolkata","lucknow","ludhiana","manali","mohali","mumbai",
  "nagpur","nashik","noida","panchkula","patna","pune","raipur","rajkot","ranchi",
  "rishikesh","surat","udaipur","vadodara","varanasi","visakhapatnam","zirakpur"
];

async function submitIndexNow() {
  const host = "aaroti.com";
  const key = "640b187d0a3bbd8d250839ea92f94185";
  const keyLocation = `https://${host}/${key}.txt`;

  const allUrls = [
    `https://${host}/`,
    ...CITIES.map(c => `https://${host}/call-girls-in-${c}`)
  ];

  console.log(`📡 Submitting ${allUrls.length} URLs to IndexNow (Bing, Yandex, Seznam)...`);

  const payload = {
    host,
    key,
    keyLocation,
    urlList: allUrls
  };

  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload)
    });

    console.log(`Response Status: ${res.status} (${res.statusText})`);
    if (res.status === 200 || res.status === 202) {
      console.log("✅ Successfully submitted to IndexNow! Search engines are indexing your pages.");
    } else {
      const text = await res.text();
      console.log("Response body:", text);
    }
  } catch (err) {
    console.error("IndexNow submission error:", err.message);
  }
}

submitIndexNow();
