import {createRouter, createWebHistory, RouteRecordRaw} from "vue-router";
import store from "@/store";
import {Actions, Mutations} from "@/store/enums/StoreEnums";
import JwtService from "@/core/services/JwtService";

const routes: Array<RouteRecordRaw> = [
    {
        path: "/",
        redirect: "/dashboard",
        component: () => import("@/Layout.vue"),
        children: [
            {
                path: "/dashboard",
                name: "dashboard",
                component: () => import("@/R_Dashboard.vue"),
            },
            {
                path: "/list_employees",
                name: "dashboard_employer_list_employees",
                component: () => import("@/R_DashboardEmployerListEmployees.vue"),
            },
            {
                path: "/list_requests",
                name: "dashboard_employer_list_requests",
                component: () => import("@/R_DashboardEmployerListRequests.vue"),
            },
            {
                path: "/invite_employee",
                name: "invite_employee",
                component: () => import("@/R_InviteEmployee.vue"),
            },
            {
                path: "/create_trip",
                name: "create_trip",
                component: () => import("@/R_CreateTrip.vue"),
            },
            {
                path: '/edit_trip/:id_',
                name: 'edit_trip',
                component: () => import("@/R_EditTrip.vue"),
                props: true
            },
            {
                path: '/trip/:id_',
                name: 'trip',
                component: () => import("@/R_Trip.vue"),
                props: true
            },
            {
                path: '/approve_request/:id_',
                name: 'approve_request',
                component: () => import("@/R_ApproveRequest.vue"),
                props: true
            },
            {
                path: "/about",
                name: "about",
                component: () => import("@/R_About.vue"),
            },
            {
                path: "/faq",
                name: "faq",
                component: () => import("@/R_Faq.vue"),
            },
            {
                path: "/idontknow",
                name: "idontknow",
                component: () => import("@/R_Idontknow.vue"),
            },
            {
                path: "/trips/statistics",
                name: "allTrip",
                component: () => import("@/R_Statistics.vue"),
            },
            {
                path: "/import",
                name: "import",
                component: () => import("@/ImportData.vue"),
            },
            {
                path: "/calendar",
                name: "calendar",
                component: () => import("@/R_Calendar.vue"),
            },
        ],
    },

    {
        path: "/",
        component: () => import("@/components/page-layouts/Auth2.vue"),
        children: [
            {
                path: "/onboarding_rhomer_include",
                name: "onboarding_rhomer_include",
                component: () =>
                    import("@/R_Onboarding_Rhomer_iframe.vue"),
            },
        ],
    },

    {
        path: "/",
        component: () => import("@/components/page-layouts/Auth.vue"),
        children: [
            {
                path: "/onboarding_employer",
                name: "onboarding_employer",
                component: () =>
                    import("@/R_Onboarding_Employer.vue"),
            },
            {
                path: "/onboarding_rhomer",
                name: "onboarding_rhomer",
                component: () =>
                    import("@/R_Onboarding_Rhomer.vue"),
            },
            {
                path: "/onboarding_employee",
                name: "onboarding_employee",
                component: () =>
                    import("@/R_Onboarding_Employee.vue"),
            },
            {
                path: "/onboarding_employee/:company",
                name: "onboarding_employee_2",
                component: () =>
                    import("@/R_Onboarding_Employee.vue"),
                props: true
            },
            {
                path: "/onboarding_self_employed",
                name: "onboarding_self_employed",
                component: () =>
                    import("@/R_Onboarding_self_employed.vue"),
                props: true
            },
        ],
    },

    {
        path: "/",
        redirect: "/profile_employer",
        component: () => import("@/Layout.vue"),
        children: [
            {
                path: '/profile_employer/:uid',
                name: 'profile_employer',
                component: () => import("@/R_ProfileEmployer.vue"),
                props: true
            },
        ],
    },
    {
        path: "/",
        redirect: "/profile_employee",
        component: () => import("@/Layout.vue"),
        children: [
            {
                path: '/profile_employee/:uid',
                name: 'profile_employee',
                component: () => import("@/R_ProfileEmployee.vue"),
                props: true
            },
        ],
    },
    {
        path: "/",
        redirect: "/profile_self_employed",
        component: () => import("@/Layout.vue"),
        children: [
            {
                path: '/profile_self_employed/:uid',
                name: 'profile_self_employed',
                component: () => import("@/R_ProfileSelfEmployed.vue"),
                props: true
            },
        ],
    },


    {
        path: "/",
        redirect: "/edit_profile_employer",
        component: () => import("@/Layout.vue"),
        children: [
            {
                path: '/edit_profile_employer/:uid',
                name: 'edit_profile_employer',
                component: () => import("@/R_EditProfileEmployer.vue"),
                props: true
            },
        ],
    },
    {
        path: "/",
        redirect: "/edit_profile_employee",
        component: () => import("@/Layout.vue"),
        children: [
            {
                path: '/edit_profile_employee/:uid',
                name: 'edit_profile_employee',
                component: () => import("@/R_EditProfileEmployee.vue"),
                props: true
            },
        ],
    },


    {
        path: "/",
        component: () => import("@/components/page-layouts/Auth.vue"),
        children: [
            {
                path: "/sign-in",
                name: "sign-in",
                component: () =>
                    import("@/SignIn.vue"),
            },
            // {
            //   path: "/sign-up",
            //   name: "sign-up",
            //   component: () =>
            //     import("@/views/crafted/authentication/basic-flow/SignUp.vue"),
            // },
            {
              path: "/password-reset",
              name: "password-reset",
              component: () =>
                import("@/views/crafted/authentication/basic-flow/PasswordReset.vue"),
            },
            {
                path: "/new-password",
                component: () =>
                    import("@/views/crafted/authentication/basic-flow/NewPassword.vue"),
                children: [
                    {
                        path: "/new-password/:guid",
                        name: "new-password",
                        component: () => import("@/views/crafted/authentication/basic-flow/NewPassword.vue"),
                    }
                ]
            },
        ],
    },

    //zm 19-05-2022
    {
        path: "/",
        component: () => import("@/Layout.vue"),
        children: [
            {
                path: "/account_setting",
                name: "account_setting",
                component: () =>
                    import("@/views/crafted/authentication/basic-flow/DeleteAccount.vue"),
            },

        ],
    },

    {
        path: "/404",
        name: "404",
        component: () => import("@/views/crafted/authentication/Error404.vue"),
    },
    {
        path: "/500",
        name: "500",
        component: () => import("@/views/crafted/authentication/Error500.vue"),
    },
    {
        path: "/:pathMatch(.*)*",
        redirect: "/404",
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

router.beforeEach(() => {
    store.commit(Mutations.RESET_LAYOUT_CONFIG);
    store.dispatch(Actions.VERIFY_AUTH, {api_token: JwtService.getToken()});

    // Scroll page to top on every route change
    setTimeout(() => {
        window.scrollTo(0, 0);
    }, 100);
});

export default router;
