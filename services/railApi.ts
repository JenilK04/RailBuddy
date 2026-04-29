// // services/railwayApi.ts

// const API_KEY = 'd28426e11fmsh217aa737744f862p1282d2jsnced06feb7831';
// const HOST = 'irctc31.p.rapidapi.com';

// export const getLiveTrainStatus = async (trainNumber: string) => {
//   const url = `https://${HOST}/train-running-status.php`;

//   // For 'application/x-www-form-urlencoded', we use URLSearchParams
//   const details = new URLSearchParams();
//   details.append('train_no', trainNumber);

//   const options = {
//     method: 'POST',
//     headers: {
//       'x-rapidapi-key': API_KEY,
//       'x-rapidapi-host': HOST,
//       'Content-Type': 'application/x-www-form-urlencoded',
//     },
//     body: details.toString(), // This sends the data as 'train_no=12936'
//   };

//   try {
//     const response = await fetch(url, options);
//     const result = await response.json();

//     // Log the result to see the station list structure
//     console.log("Full API Result:", JSON.stringify(result, null, 2));

//     // Look for the array of stations in the response (usually named 'data' or 'status')
//     if (result && result.status && result.data) {
//       return result.data; 
//     }
//     return null;
//   } catch (error) {
//     console.error("Fetch Error:", error);
//     return null;
//   }
// };