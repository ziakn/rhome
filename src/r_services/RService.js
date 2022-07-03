// const IP = "http://127.0.0.1:5105";
// const IP = "https://rhomeapi.overpassage.com";
// const IP = "https://dashboard.rhome.world/api/";
// const IP = "https://api.ludi.coach";
// const IP = "http://192.168.0.115:5105";
const IP = "http://127.0.0.1:5000";

let cors = "cors";

import {parseClassNames} from "@fullcalendar/core";
import {VueCookieNext} from "vue-cookie-next";

var isAuthenticated_ = false;
var firstRun = true;
var error = "";
var userData = null;

//export default class UserService {
class UserService {
    isAuthenticated() {
        return isAuthenticated_;
    }

    async getUserData() {
        // console.log(firstRun, userData);
        if (firstRun || userData == null) {
            firstRun = false;
            await this.getUser();
            // console.log("done getting");
            console;
        }
        return userData;
    }

    getCountries() {
        return fetch(IP + "/countries", {
            mode: cors,
            credentials: "include",
        }).then((res) => res.json());
    }

    getRoles(user_input) {
        return fetch(IP + "/roles" + "?" + new URLSearchParams({
            user_input: user_input,
        }), {
            // return fetch(IP + "/roles", {
            mode: cors,
            credentials: "include",
        }).then((res) => res.json());
    }

    createCompany(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/companies/create", requestOptions).then((res) =>
            res.json()
        );
    }

    createEmployee(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/employees/create", requestOptions).then((res) =>
            res.json()
        );
    }

    createSelfEmployed(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/self-employed/create", requestOptions).then((res) =>
            res.json()
        );
    }

    deleteEmployee(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/employees/delete", requestOptions).then((res) =>
            res.json()
        );
    }

    saveRhomer(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/rhomer/create", requestOptions).then((res) =>
            res.json()
        );
    }

    createTrip(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/trips/create", requestOptions).then((res) =>
            res.json()
        );
    }

    updateTrip(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/trips/update", requestOptions).then((res) =>
            res.json()
        );
    }

    getTrip(id_) {
        return fetch(IP + "/trips/get/" + id_, {
            mode: cors,
            credentials: "include",
        }).then((res) => res.json());
    }

    getAllTrips() {
        return fetch(IP + "/company/trips", {
            mode: cors,
            credentials: "include",
        }).then((res) => res.json());
    }

    deleteTrip(id_) {
        return fetch(IP + "/trips/delete/" + id_, {
            mode: cors,
            credentials: "include",
        }).then((res) => res.json());
    }

    getTrips() {
        return fetch(IP + "/trips/getall", {
            mode: cors,
            credentials: "include",
        })
            .then((res) => res.json())
            .catch((err) => console.log(err));
    }

    getChecklist(tripid) {
        return fetch(IP + "/checklist/get/" + tripid, {
            mode: cors,
            credentials: "include",
        }).then((res) => res.json());
    }

    updateChecklist(data, tripid) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/checklist/update/" + tripid, requestOptions).then(
            (res) => res.json()
        );
    }

    getAllRequests() {
        return fetch(IP + "/requests/getall", {
            mode: cors,
            credentials: "include",
        })
            .then((res) => res.json())
            .catch((err) => console.log(err));
    }

    getRequest(id_) {
        return fetch(IP + "/requests/get/" + id_, {
            mode: cors,
            credentials: "include",
        }).then((res) => res.json());
    }

    updateA1Status(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/trips/seta1status", requestOptions)
            .then((res) => res.json());
    }

    updateCStatus(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/trips/setcstatus", requestOptions)
            .then((res) => res.json());
    }

    updateRequestStatus(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/requests/setstatus", requestOptions).then((res) =>
            res.json()
        );
    }

    logoutUser() {
        isAuthenticated_ = false;
        firstRun = true;
        error = "";
        userData = null;
        return fetch(IP + "/accounts/logout", {
            mode: cors,
            credentials: "include",
        }).then((res) => res.json());
    }

    loginUser(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/accounts/login", requestOptions)
            .then((res) => res.json())
            .then((res) => {
                console.log("logging in");
                console.log(res);
                if ("error" in res) {
                    isAuthenticated_ = false;
                    error = res["error"];
                } else {
                    isAuthenticated_ = true;
                    userData = res;
                    firstRun = false;
                }
                return res;
            });
    }

    getCompanies() {
        return fetch(IP + "/companies/getall", {
            mode: cors,
            credentials: "include",
        }).then((res) => res.json());
    }

    getUser() {
        return fetch(IP + "/accounts/get", {
            mode: cors,
            credentials: "include",
        }).then((res) => res.json().then((res) => {
            console.log("Getting sync user data");
            console.log("from get authenticated", res);
            if ("error" in res) {
                isAuthenticated_ = false;
                error = res["error"];
            } else {
                isAuthenticated_ = true;
                userData = res;
                console.log(userData);
            }
            console.log(isAuthenticated_);
            return res;
        })
            .catch((err) => console.log(err)));
    }

    getEmployerAccount(id_) {
        return fetch(IP + "/accounts/employer/get/" + id_, {
            mode: cors,
            credentials: "include",
        }).then((res) => res.json());
    }

    getEmployeeAccount(id_) {
        return fetch(IP + "/accounts/employee/get/" + id_, {
            mode: cors,
            credentials: "include",
        }).then((res) => res.json());
    }

    getSelfEmployedAccount(id_) {
        return fetch(IP + "/accounts/self-employed/get/" + id_, {
            mode: cors,
            credentials: "include",
        }).then((res) => res.json());
    }

    getAllEmployees() {
        return fetch(IP + "/employer/getallemployees", {
            mode: cors,
            credentials: "include",
        })
            .then((res) => res.json())
            .catch((err) => console.log(err));
    }

    editEmployee(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/employees/update", requestOptions).then((res) =>
            res.json()
        );
    }

    editEmployer(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/companies/update", requestOptions).then((res) =>
            res.json()
        );
    }

    editSelfEmployed(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/self-employed/update", requestOptions).then((res) =>
            res.json()
        );
    }

    updateCounter() {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/idontknow", requestOptions)
            .then((res) => res.json());
    }

    sendInvite(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/companies/invite_company", requestOptions).then((res) =>
            res.json()
        );
    }

    inviteEmployee(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/companies/invite_employee", requestOptions).then(
            (res) => res.json()
        );
    }

    // zm 21-05-2022
    deleteAccount(id_) {
        return fetch(
            IP + '/accounts/delete/' + id_,
            {
                mode: cors,
                credentials: 'include'
            }
        ).then(res => res.json());
    }

    // zm 10-06-2022

    changePassword(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/accounts/changepassword", requestOptions).then(
            (res) => res.json()
        );
    }

    changeEmail(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/accounts/changeemail", requestOptions).then(
            (res) => res.json()
        );
    }


    // ----

    getColorsCookie() {
        return VueCookieNext.getCookie("colortheme");
    }

    getColors() {
        var theme = VueCookieNext.getCookie("colortheme");

        if (theme == "blue") {
            return ["white", "#888ed5", "#6069c8", "#3944bc"];
        } else if (theme == "green") {
            return ["black", "#83D475", "#ABE098", "#d7f7ca"];
        } else {
            return ["white", "#3944bc", "#6069c8", "#888ed5"];
        }
    }

    setColors(value) {
        VueCookieNext.setCookie("colortheme", value);
    }

    updateObjective(data) {
        const requestOptions = {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
            mode: cors,
            credentials: "include",
        };
        return fetch(IP + "/objectives/update", requestOptions).then((res) =>
            res.json()
        );
    }
}

var useUserService = new UserService();

export default new UserService();
