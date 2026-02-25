import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function CreateTweet() {

const navigate = useNavigate();

const [tweetData, setTweetData] = useState("");
const [image, setImage] = useState(null);


const handleSubmit = async (e) => {

e.preventDefault();

const token = localStorage.getItem("myToken");

if (!token) {
alert("Please login first");
navigate("/login");
return;
}

if (!image) {
alert("Please select an image");
return;
}

try {

const formData = new FormData();

formData.append("tweetData", tweetData);
formData.append("image", image);

const res = await axios.post(
"http://localhost:7000/tweet/post",
formData,
{
headers: {
"auth-token": token,
"Content-Type": "multipart/form-data",
},
}
);

if (res.data.success) {

alert("Tweet posted successfully");
navigate("/tweets");

} else {

alert(res.data.message);

}

} catch (error) {

console.error(error);
alert("Tweet post failed");

}

};


return (

<div style={{ padding: "20px" }}>

<h2>Create Tweet</h2>

<form onSubmit={handleSubmit}>

<div>

<label>Tweet Text</label>

<textarea
value={tweetData}
onChange={(e) => setTweetData(e.target.value)}
required
/>

</div>


<div>

<label>Upload Image</label>

<input
type="file"
onChange={(e) => setImage(e.target.files[0])}
/>

</div>


<button type="submit">Post Tweet</button>

</form>

</div>

);

}