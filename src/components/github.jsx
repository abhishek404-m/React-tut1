import { useLoaderData } from "react-router-dom";

function Github() {
  const profileData = useLoaderData();
  // useEffect(()=>{
  //     fetch('https://api.github.com/users/abhishek404-m').then(res=>res.json()).then(data=>{setProfileData(data)})
  // },[])
  return (
    <div className="text-center m-4 bg-gray-600 text-white">
      <h2>Github</h2>
      <p>Followers:{profileData.followers}</p>
      <img src={profileData.avatar_url} alt="gitpic" width={300} />
    </div>
  );
}

export default Github;

export const githubLoader = async () => {
  const response = await fetch("https://api.github.com/users/abhishek404-m");
  return response.json();
};
