import Window from "../Window/Window";
import "./Profile.css";
import Button from "../Button/Button";
import { useNavigate } from "react-router-dom";
import ReplayMessage from "../ReplayMassage/ReplayMassage";
import { useState } from "react";

const Profile = () => {
    const navigate = useNavigate();
    const [userIsDone, setUserIsDone] = useState(false);
    const [showDeleteMessage, setShowDeleteMessage] = useState(false);
    const [hasChanged, setHasChanged] = useState(false);
    const [formData, setFormData] = useState({ firstName: "", surname: "", phone: "", email: "", street: "", postcode: "", city: "", country: "",});

    function userIsDoneUpdating() {
        setUserIsDone(true);
    }
    function userIsDoneDeleting() {
        setShowDeleteMessage(true);
    }

    if (showDeleteMessage) {
        return (
            <div className="delete-message">
                <ReplayMessage text="Are you sure you want to delete your account?" buttonText="Yes, Delete"
                    extraButton
                    extraButtonText="Cancel"
                    onClick={() => navigate("/")}
                    onExtraButtonClick={() => setShowDeleteMessage(false)}
                />
            </div>
        );
    }
    if (userIsDone) {
        return ( <ReplayMessage text="Your profile has been updated" buttonText="Back" onClick={() => navigate("/my-pages")} />);
    }

    return (
        <div>
            <div className="top-bar" id="top-bar-change">
                <div className="top-bar-item-change-password active">Profile</div>
                <div className="top-bar-item-change-password">Invoices</div>
                <div className="top-bar-item-change-password">Charging History</div>
            </div>
            <Window className="">
                <div className="d-flex flex-row justify-content-between gap-5 mb-5">
                    {/* ________________________________________________ Left Column ________________________________________________ */}
                    <div className="d-flex flex-column gap-3 flex-fill">
                        <div className="d-flex flex-column text-start bigText">
                            First name:
                            <input className="whiteBG2" type="text"
                                value={formData.firstName}
                                onChange={(e) => {
                                    setFormData({ ...formData, firstName: e.target.value });
                                    setHasChanged(true);
                                }}
                                required
                            />
                        </div>
                        <div className="d-flex flex-column text-start bigText">
                            Surname:
                            <input className="whiteBG2" type="text"
                                value={formData.surname}
                                onChange={(e) => {
                                    setFormData({ ...formData, surname: e.target.value });
                                    setHasChanged(true);
                                }}
                                required
                            />
                        </div>
                        <div className="d-flex flex-column text-start bigText">
                            Phone number:
                            <input className="whiteBG2" type="tel" inputMode="numeric" placeholder="077-777-7777" pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
                                value={formData.phone}
                                onChange={(e) => {
                                    setFormData({ ...formData, phone: e.target.value });
                                    setHasChanged(true);
                                }}
                                required
                            />
                        </div>
                        <div className="d-flex flex-column text-start bigText">
                            Email:
                            <input className="whiteBG2" type="email" placeholder="xxxx@xxx.com"
                                value={formData.email}
                                onChange={(e) => {
                                    setFormData({ ...formData, email: e.target.value });
                                    setHasChanged(true);
                                }}
                                required />
                        </div>
                    </div>

                    {/* ________________________________________________ Right Column ________________________________________________ */}

                    <div className="d-flex flex-column gap-3 flex-fill">
                        <div className="d-flex flex-column text-start bigText">
                            Street Address:
                            <input className="whiteBG2" type="text"
                                value={formData.street}
                                onChange={(e) => {
                                    setFormData({ ...formData, street: e.target.value });
                                    setHasChanged(true);
                                }}
                                required />
                        </div>
                        <div className="d-flex flex-column text-start bigText">
                            Post Code:
                            <input className="whiteBG2" type="tel" placeholder="12345" pattern="[1-9]{5}"
                                value={formData.postcode}
                                onChange={(e) => {
                                    setFormData({ ...formData, postcode: e.target.value });
                                    setHasChanged(true);
                                }}
                                required />
                        </div>
                        <div className="d-flex flex-column text-start bigText">
                            City:
                            <input className="whiteBG2" type="text"
                                value={formData.city}
                                onChange={(e) => {
                                    setFormData({ ...formData, city: e.target.value });
                                    setHasChanged(true);
                                }}
                                required />
                        </div>
                        <div className="d-flex flex-column text-start bigText">
                            Country:
                            <input className="whiteBG2" type="text"
                                value={formData.country}
                                onChange={(e) => {
                                    setFormData({ ...formData, country: e.target.value });
                                    setHasChanged(true);
                                }}
                                required />
                        </div>
                    </div>
                </div>

                {/* ____________________________ Update Profile Button, Change Password & Delete Account ____________________________ */}

                <div className="d-flex flex-column align-items-center w-100 mt-4">
                    <Button
                        style="primary"
                        text="Update Profile"
                        className="p-2 bigText w-25 text-center"
                        onClick={() => { if (hasChanged) userIsDoneUpdating(); }}
                    />

                    <div className="position-relative w-100 mt-4">
                        <h3 className="m-0 position-absolute start-50 translate-middle-x text-center" 
                        style={{ color: "#335b35", cursor: "pointer" }}
                            onClick={() => navigate("/change-password")}
                        >
                            Change Password
                        </h3>
                        <h3 className="m-0 text-end" style={{ color: "#DE6854", cursor: "pointer" }} 
                        onClick={() => { userIsDoneDeleting() }}
                        >
                            Delete Account
                        </h3>
                    </div>
                </div>
            </Window>
        </div>
    )
};

export default Profile;
