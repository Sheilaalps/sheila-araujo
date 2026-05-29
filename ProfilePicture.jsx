import './ProfilePicture.css'; 

const ProfilePicture = ({ imageUrl, altText }) => {
  return (
    <div className="profile-picture-container">
      <img src={imageUrl} alt={altText} className="profile-picture" />
    </div>
  );
};

export default ProfilePicture;