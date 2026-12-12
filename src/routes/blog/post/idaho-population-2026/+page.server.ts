import { CENSUS_API_KEY } from "$app/env/private";

const baseUrl = "api.census.gov/data";
const userAgent = "https://ndrewwm.com/blog/post/idaho-population-2026";

function buildRequest(
  year: number,
  getOpt: string = "NAME,POP",
  forOpt: string = "state:16,30,41,49,53",
  route: string = "pep/charv",
) {
  let params = new URLSearchParams();
  params.append("get", getOpt);
  params.append("for", forOpt);
  params.append("key", CENSUS_API_KEY);
  
  let url = `https://${baseUrl}/${year}/${route}`;
  let twenties = [2020, 2021, 2022, 2023, 2024, 2025];
  if (twenties.includes(year)) {
    url = `https://${baseUrl}/2025/${route}`;
    for (let yr of twenties) {
      params.append("YEAR", String(yr));
    }
  }

  if (year === 2019) {
    params.append("DATE_CODE", "3:12");
  }

  return `${url}?${params}`;
}

function cleanArrayResults(results: string[][], year: number) {
  let columns = results.at(0)!.map(
    (column) => column.toLowerCase().replace("geo", "").replace("pop", "popest")
  );
  let data = results.slice(1);

  data = data.map((row) => {
    let record = Object.fromEntries(
      columns.map((column, index) => [column, row[index]])
    )
    record.year = year < 2020 ? Number(record?.date_code) + 2007 : Number(record?.year);
    record.popest = Number(record.popest);
    return record;
  });

  if (year === 2015) {
    data = data.map((row) => {
      row.name = row.name.split(",").at(0);
      return row;
    });
  }

  return data;
}

export async function load({ fetch, setHeaders }) {  
  let statePops = [];
  for (let year = 2019; year < 2021; year++) {
    let route = year <= 2019 ? "pep/population" : "pep/charv";
    let getOpt = year < 2019 ? "GEONAME,POP" : "NAME,POP";
    let url = buildRequest(year, getOpt, "state:16,30,41,49,53", route);

    let request = await fetch(url, { headers: { "User-Agent": userAgent } });
    if (request.status !== 200) {
      console.log(year);
      continue;
    }

    let stateJson = await request.json();
    let statePop = cleanArrayResults(stateJson, year);
    statePops = [...statePops, ...statePop];
  }

	setHeaders({ "Cache-Control": "max-age=3600" });
  return {
    states: statePops,
  };
}
