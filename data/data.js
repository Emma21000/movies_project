// export async function fetchCast(){
// const url = 'https://imdb236.p.rapidapi.com/api/imdb/cast/nm0000190/titles';
// const options = {
// 	method: 'GET',
// 	headers: {
// 		'x-rapidapi-key': '3a91605483msh27d936123da9a42p107f21jsn044ed64ba7a7',
// 		'x-rapidapi-host': 'imdb236.p.rapidapi.com'
// 	}
// };
//   try {
//     const response = await fetch(url, options);
//     const result = await response.json();
//     return result;
//   } catch (error) {
//     console.error("Fetch error:", error);
//     return null;
//   }
// }

// export async function fetchCast() {
//   const url = "https://moviesverse1.p.rapidapi.com/new-horror";
//   const options = {
//     method: "GET",
//     headers: {
//       "x-rapidapi-key": "3a91605483msh27d936123da9a42p107f21jsn044ed64ba7a7",
//       "x-rapidapi-host": "moviesverse1.p.rapidapi.com",
//     },
//   };

//   try {
//     const response = await fetch(url, options);
//     const result = await response.json();
//     console.log(result);
//     return result;
//   } catch (error) {
//     console.error("error");
//     return null;
//   }
// }
export async function fetchCast(){
  const url = 'https://imdb236.p.rapidapi.com/api/imdb/cast/nm0000190/titles';
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': '3a91605483msh27d936123da9a42p107f21jsn044ed64ba7a7',
      'x-rapidapi-host': 'imdb236.p.rapidapi.com'
    }
  };
  
  try {
    const response = await fetch(url, options);
    const result = await response.json();
    console.log(result);
    return result
  } catch (error) {
    console.error(error);
    return null
  }
}