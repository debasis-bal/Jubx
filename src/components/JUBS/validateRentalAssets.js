function validateRentalAssets(data) {
  const errors = [];
  if (data.job_title.trim() === "") {
    errors.push("Job_title is required");
  }
  if (data.category.trim() === "") {
    errors.push("Job Category is required");
  }
  if (data.min_pay <= 0) {
    errors.push("min_pay is required");
  }
  if (data.max_pay <= 0) {
    errors.push("max_pay is required");
  }
  if (data.emp_type.trim() === "") {
    errors.push("Job Type is required");
  }
  if (data.work_mode.trim() === "") {
    errors.push("Employement Type is required");
  }
  if (data.experience_level.trim() === "") {
    errors.push("Required Experience is required");
  }
  
   

  if (data.years_of_experience <= 0) {
     errors.push("Choose Years of Experience")
  }  


  if (data.jd.trim() === "") {
    errors.push("Job Description is required");
  }
  if (data.benifits.trim() === "") {
    errors.push("Job Benifits is required");
  }
  // const Array=data.skills
  // if (!Array.isArray(data.skills) || data.skills.length === 0) {
  //   errors.push("At least one skill is required");
  // }
  
  // if (!data.official_notification) {
  //   errors.push("Official Notification is required");
  // }
  
  
  if (data.city.trim() === "") {
    errors.push(" City is required");
  }
  if (data.state.trim() === "") {
    errors.push("State is required");
  }
  if (data.country.trim() === "") {
    errors.push("Country is required");
  }
  if (data.address.trim() === "") {
    errors.push("Address is required");
  }
  if (!data?.latitude || data.latitude.trim() === "") {
    errors.push("Latitude is required");
  }
  
  if (!data?.longitude || data.longitude.trim() === "") {
    errors.push("Longitude is required");
  }

 

  return errors;
}
function checkIfJsonIsEmpty(jsonObject) {
  // Check if the JSON object is empty
  return jsonObject && Object.keys(jsonObject).length === 0;
}
module.exports = validateRentalAssets;
