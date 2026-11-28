import AccessibilityBar from '../components/AccessibilityBar';
import NavBar from '../components/NavigationBar';
// import profileData from "../content/profile.json";
// import { getProfiles, getCurrentUserId } from "../utils/db";
import { getProfiles, getCurrentUserId, clearCurrentUserId } from "../utils/db";
import ActionButton from "../components/ActionButton";
import { useNavigate } from 'react-router-dom';
import Avatar from '../components/Avatar';
import { useTranslation } from 'react-i18next';

function Profile() {
  const { t } = useTranslation();
  // const pID = localStorage.getItem("profile_id");
  // const profiles = JSON.parse(localStorage.getItem("profiles")) || profileData.profiles;
  const pID = getCurrentUserId();
  const profiles = getProfiles();
  const profile = profiles.find((p) => p.id === Number(pID)) || profiles[0];
  const gender = profile.gender === "M" ? "male" : "female";
  const navigate = useNavigate();

  // Logs out and goes back to the New User / Existing User start screen
  const handleLogoutClick = () => {
    clearCurrentUserId();
    navigate("/");
  };

  return <div className="flex flex-col h-[100dvh] w-full overflow-hidden text-base">
    <AccessibilityBar></AccessibilityBar>

    <main className="flex-1 py-4 px-4 overflow-y-auto min-h-0 flex flex-col gap-y-4 w-full mx-auto max-w-md items-center">
      {/* <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
        <img></img>
      </div> */}
      <Avatar />


      <div className="flex flex-col gap-y-2 items-center">
        <h1 translate="no" className="notranslate font=heading text-left text-lg">{profile.name}</h1>
        <h3 translate="no" className="notranslate font=heading text-left text-sm">{t(gender)} </h3>
        <h3 className="font=heading text-left text-sm">{profile.age}</h3>
        <h3 className="font=heading text-left text-sm">{profile.personality}</h3>
      </div>

      <div className="w-full mx-auto max-w-md p-6 bg-gray-100 rounded-2xl shadow-sm flex-shrink-0">
        <div className="flex flex-col gap-y-4">
          <div className="flex items-center justify-between w-full gap-2">
            <h1 translate="no" className="notranslate font=heading text-left text-lg">{t('interests')}</h1>
            {/* <ActionButton title="Edit" className="self-center text-left bg-gray-300" onClick={() => navigate(`/newuser`)} /> */}
            <ActionButton translate="no" id="profile-edit-button" title={t('edit')} className="notranslate self-center text-left bg-gray-300" onClick={() => navigate(`/editprofile`)} />
          </div>

          <div className="grid grid-cols-3 gap-2">
            {profile.interests.length > 0 ? (
              profile.interests.map((interests) => (
                <div
                  key={interests}
                  className="min-w-0 w-full bg-white rounded-xl px-3 py-2 shadow-md min-h-[75px] grid place-items-center text-center font-bold text-md [overflow-wrap:anywhere]"
                >
                  <span className="min-w-0 max-w-full">{interests}</span>
                </div>
              ))
            ) : (
              <p translate="no" className="notranslate text-gray-500 text-left col-span-full">{t('no-interests')} </p>
            )}
          </div>


          <h1 translate="no" className="notranslate font=heading text-left text-lg">{t('dietary')}</h1>

          <div className="grid grid-cols-3 gap-2">
            {profile.dietery_restrictions.length > 0 ? (
              profile.dietery_restrictions.map((dietery) => (
                <div
                  key={dietery}
                  className="min-w-0 w-full bg-white rounded-xl px-3 py-2 shadow-md min-h-[75px] grid place-items-center text-center font-bold text-md [overflow-wrap:anywhere]"
                >
                  <span className="min-w-0 max-w-full">{dietery}</span>
                </div>
              ))
            ) : (
              <p translate="no" className="notranslate text-gray-500 text-left col-span-full">{t('no-dietary')} </p>
            )}
          </div>
        </div>
      </div>

      {/* Sits right under the Interests / Dietary box */}
      {/* <ActionButton title="Log out" onClick={handleLogoutClick} /> */}
      <ActionButton translate="no" title={t('logout')} className="notranslate" onClick={handleLogoutClick} />

    </main>

    <NavBar></NavBar>
  </div>;
}
export default Profile;