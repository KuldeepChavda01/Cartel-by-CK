import { useContext, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { AuthContext } from "../context/AuthContext";
import axiosInstance from "../api/axios";
import Loading from "../components/Loading";
import "../styles/profile.css";

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axiosInstance.get(`/users/${user?.id}`);
        setProfileData(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    if (user?.id) fetchUser();
  }, [user]);

  return (
    <div className="profile-wrapper">
      <Navbar />
      <div className="profile-container">
        {loading ? (
          <Loading type="spinner" />
        ) : (
          <div className="profile-card">
            <div className="profile-header">
              <div className="profile-image-section">
                <img src={profileData?.image} alt="Avatar" />
              </div>
              <div className="profile-identity">
                <h1>
                  {profileData?.firstName} {profileData?.lastName}
                </h1>
                <p className="username">@{profileData?.username}</p>
                <span className="badge">Premium Member</span>
              </div>
            </div>

            <div className="profile-grid">
              <div className="profile-info-box">
                <label>Email Address</label>
                <h3>{profileData?.email}</h3>
              </div>
              <div className="profile-info-box">
                <label>Phone Number</label>
                <h3>{profileData?.phone}</h3>
              </div>
              <div className="profile-info-box">
                <label>Gender</label>
                <h3>{profileData?.gender}</h3>
              </div>
              <div className="profile-info-box">
                <label>University</label>
                <h3>{profileData?.university}</h3>
              </div>
              <div className="profile-info-box full-width">
                <label>Company</label>
                <h3>
                  {profileData?.company?.name} — {profileData?.company?.title}
                </h3>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
