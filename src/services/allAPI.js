// registerAPI.js or similar file content from the first image
import commonAPI from "./commonAPI"
import serverURL from "./serverURL"

//register api : called by Auth component when register btn clicked
export const registerAPI = async (userDetails) => {
  return await commonAPI("POST", `${serverURL}/register`, userDetails)
}