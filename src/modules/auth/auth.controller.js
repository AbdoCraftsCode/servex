import { Router } from "express";
import { validation } from "../../middlewere/validation.middlewere.js";
import  * as validators from "../auth/auth.validate.js"
import { addAuthorizedUser, addAuthorizedUserToSupermarket, addProduct, addSection, confirmOTP, createAdminUser, createAppointment, createBranch, createComplaintttt, createDoctor, createEvaluation, createMainGroup, createMode, createOrder, createOrderSupermarket, createPaidService, createPaidServiceDrivers, createPermissions, createProduct, createPropertyBooking, createQuestion, createRentalProperty, createReport, createRestaurant, createService, createSubGroup, createSubscriptionPlan, createSupermarket, createUserByOwner, deleteAdminUser, deleteAppSettings, deleteDoctor, deleteMainGroup, deletePermission, deleteProduct, deleteProducts, deleteRentalProperty, deleteRestaurant, deleteSection, deleteSingleQuestion, deleteSubGroup, deleteSubscriptionPlan, deleteSupermarket, deleteUserByAdmin, deleteUserByOwner, findNearbyDrivers, forgetPassword, getAcceptedOrders, getAccessibleSupermarket, getAllAdminUsers, getAllImages, getAllNormalUsers, getAllPaidServiceDrivers, getAllPaidServices, getAllPaidServicesadmin, getAllPermissions, getAllRentalProperties, getAllServiceProviders, getAllSubscriptionPlans, getBranches, getClinetHistory, getDeliveredOrdersByDriver, getDoctorAppointments, getDoctors, getDriverHistory, getDriverOrdersStats, getDriverStats, getEvaluations, getMainGroupsForUser, getMainGroupsWithSubGroups, getManagerRestaurants, getMyDoctorProfile, getMyEvaluations, getMyRestaurantsProducts, getMySubGroups, getNotificationsByDoctor, getNotificationsByProperty, getNotificationsByRestaurant, getNotificationsByUser, getOwnerRestaurants, getProductsByRestaurant, getPropertyBookings, getQuestionsByMainGroups, getReports, getRestaurantOrders, getRestaurants, getRideRequestById, getServices, getSubGroupsByMainGroup, getSupermarket, getSupermarketAdmin, getSupermarketNotifications, getSupermarketOrders, getSupermarketSections, getSupermarketWithSectionsAndProducts, getUserOrders, getUserRentalProperties, getUsersByOwner, markAllNotificationsAsRead, markAllNotificationsAsReadDoctor, markAllNotificationsAsReadProperty, registerRestaurant, resetPassword, sendotpphone, signup, signupdelivery, signupServiceProvider, signupwithGmail, updateAdminUser, updateBranch, updateDoctor, updateMainGroup, updateMyProfile, updateOrderStatus, updateOrderStatusSupermarket, updatePermission, updateProduct, updateProductsupermarket, updateRentalProperty, updateRestaurant, updateSection, updateService, updateSingleQuestion, updateSubGroup, updateSubscription, updateSubscriptionPlan, updateSupermarket, updateUser, updateUserByOwner, uploadImages,  } from "./service/regestration.service.js";
import { acceptNegotiationByClient, addFavoritePlace, blockUser, cancelBooking, cancelOrder, completeProfileProvider, confirEachOtp, createBooking, CreateBranch, createComplaint, createContest, createKiloPrice, createMainCategory, createNegotiation, createOrderClient, createOrUpdateSettings, createPaymentIntent, createProviderBranch, createReview, CreateService, createSubCategory, createWithdrawRequest, DeleteBranch, deleteFavoritePlace, deleteKiloPrice, deleteMainCategory, deleteMyAccount, DeleteService, deleteSubCategory, forgetpassword,   forgetPasswordphone,   forgetPasswordphoneadmin,   GetAllBranches,   getAllComplaints,   getAllComplaintsadmin,   getAllProviderBranches,   getAllWithdrawRequests,   getAppSettingsAdmin,   GetBranchById,   getCategories,   getCategoriesforUser,   getClientBookings,   getClientReviews,   getCompletedOrders,   getDeliveryHistory,   getDriverPaymentsSummary,   getDriverPaymentsSummaryADMIN,   getKiloPrice,   getMyactiveOrders,   getMyActiveOrdersForDelivery,   getMyCompactProfile,   getMycompletedOrders,   getMyFavoritePlaces,   getMyInfo,   getMyPendingOrders,   getMyPendingWithdrawRequests,   getMyPendingWithdrawRequestsAdmin,   getMyProfile,   getPendingOrdersForDelivery,   getProviderProfile,   getServicesByProviderBranch,   getServicesBySubCategory,   getSettings,   getSubCategoriesWithDiscount,   getUserNotifications,   login, loginAdmin, loginRestaurant, loginwithGmail, markAllNotificationsAsReadd, refreshToken, resendOTP, resetpassword, resetPasswordphone, resetSucceededPayments, reviewDeliveryAccount, reviewWithdrawRequest, sendNotificationById, stripeWebhook, unblockUser, UpdateBranch, updateKiloPrice, updateMainCategory, updateOrderStatusdlivery, UpdateService, updateSubCategory, updateUserLanguage, updateUserLocation, verifyOTP, verifyOtpControllerProvider, verifyPayment } from "./service/authontecation.service.js";
import { authentication, checkRestaurantPermission } from "../../middlewere/authontcation.middlewere.js";

const routr = Router()



import axios from "axios";
import dotenv from "dotenv";
import { fileValidationTypes, uploadCloudFile } from "../../utlis/multer/cloud.multer.js";
import express from "express"
dotenv.config();
routr.post("/stripeWebhook", express.raw({ type: "application/json" }), stripeWebhook);


routr.post(


    "/createDoctor",
    authentication(),
    uploadCloudFile([
        ...fileValidationTypes.image,
        ...fileValidationTypes.document
    ]).fields([
        { name: "profileImage", maxCount: 1 },
        { name: "certificates", maxCount: 10 }
    ]),
    createDoctor
);


routr.patch(
    "/updateDoctor/:id",
    authentication(),
    uploadCloudFile([
        ...fileValidationTypes.image,
        ...fileValidationTypes.document
    ]).fields([
        { name: "profileImage", maxCount: 1 },
        { name: "certificates", maxCount: 10 }
    ]),
    updateDoctor
);



routr.post(
    "/signupServiceProvider",
    uploadCloudFile([
        ...fileValidationTypes.image,
        ...fileValidationTypes.document
    ]).fields([
        { name: "nationalIdImage", maxCount: 1 },
        { name: "driverLicenseImage", maxCount: 1 },
        { name: "profiePicture", maxCount: 1 },
        { name: "carLicenseImage", maxCount: 1 },
        { name: "carImages", maxCount: 10 },
        { name: "Insurancedocuments", maxCount: 1 }
    ]),
    signupServiceProvider
);

routr.post(
    "/createRentalProperty",
    authentication(), // تحقق من التوكن
    uploadCloudFile([
        ...fileValidationTypes.image,
        ...fileValidationTypes.document
    ]).fields([
        { name: "images", maxCount: 10 } // صور العقار
    ]),
    createRentalProperty
);

routr.get(
    "/getAllPaidServicesadmin",

    getAllPaidServicesadmin
);


routr.post(
    "/createRestaurant",
    authentication(), // تحقق من التوكن
    uploadCloudFile([
        ...fileValidationTypes.image,
        ...fileValidationTypes.document
    ]).fields([
        { name: "image", maxCount: 10 },
        { name: "menuImages", maxCount: 10 } // صور العقار
    ]),
    createRestaurant
);


routr.post(
    "/createMainCategory",
    authentication(),
    uploadCloudFile(fileValidationTypes.image).single("image"),
    createMainCategory
);

routr.put(
    "/updateMainCategory/:id",
    authentication(),
    uploadCloudFile(fileValidationTypes.image).single("image"),
    updateMainCategory
);


routr.put(
    "/updateSubCategory/:id",
    authentication(),
    uploadCloudFile(fileValidationTypes.image).single("image"),
    updateSubCategory
);




routr.post(
    "/createSubCategory",
    authentication(),
    uploadCloudFile(fileValidationTypes.image).single("image"),
    createSubCategory
);

routr.delete(
    "/deleteMainCategory/:id",
    authentication(),
   
    deleteMainCategory
);


routr.delete(
    "/deleteSubCategory/:id",
    authentication(),

    deleteSubCategory
);


routr.post(
    "/completeProfileProvider",
    authentication(),
    uploadCloudFile([
        ...fileValidationTypes.image,
        ...fileValidationTypes.document   // عشان PDF
    ]).fields([
        { name: "personalIdentity", maxCount: 1 },
        { name: "businessRegister", maxCount: 1 }
    ]),
    completeProfileProvider
);



routr.patch(
    "/updateMyProfile",
    authentication(), // تحقق من التوكن
    uploadCloudFile([
        ...fileValidationTypes.image,
        ...fileValidationTypes.document
    ]).fields([
        { name: "carImages", maxCount: 10 },
        { name: "profiePicture", maxCount: 10 } // صور العقار
    ]),
    updateMyProfile
);



routr.post("/uploadImages",
    authentication(),

    uploadCloudFile(fileValidationTypes.image).array("images"),
    uploadImages
)







routr.post(
    "/createSupermarket",
    authentication(),
    uploadCloudFile([
        ...fileValidationTypes.image,
        ...fileValidationTypes.document
    ]).fields([
        { name: "image", maxCount: 1 },          // cover image
        { name: "bannerImages", maxCount: 10 }   // banners
    ]),
    createSupermarket
);


routr.patch(
    "/updateSupermarket/:id",
    authentication(),
    uploadCloudFile([
        ...fileValidationTypes.image,
        ...fileValidationTypes.document
    ]).fields([
        { name: "image", maxCount: 1 },          // cover image
        { name: "bannerImages", maxCount: 10 }   // banners
    ]),
    updateSupermarket
);





routr.post(
    "/addProduct/:sectionId",
    authentication(),
    uploadCloudFile([
        ...fileValidationTypes.image
    ]).fields([
        { name: "images", maxCount: 10 }
    ]),
    addProduct
);

routr.post(
    "/createProduct",
    authentication(),
    uploadCloudFile([
        ...fileValidationTypes.image,
        ...fileValidationTypes.document
    ]).fields([
        { name: "images", maxCount: 10 }
    ]),
    checkRestaurantPermission(["manager"]),
    createProduct
);




routr.post("/signup", signup)

routr.post(
    "/signupdelivery",
    uploadCloudFile([
        ...fileValidationTypes.image,
        ...fileValidationTypes.video
    ]).fields([
        { name: "video", maxCount: 1 },
        { name: "profile1", maxCount: 1 },
        { name: "profile2", maxCount: 1 }
    ]),
    signupdelivery
);


routr.post(
    "/createReview",
    authentication(),
    uploadCloudFile([
        ...fileValidationTypes.image,
        ...fileValidationTypes.video
    ]).fields([
        { name: "video", maxCount: 10 },
        { name: "after", maxCount: 10},
        { name: "before", maxCount: 10 }
    ]),
    createReview
);



routr.patch("/updateOrderStatusdlivery/:orderId", authentication(), updateOrderStatusdlivery)
routr.delete("/deleteFavoritePlace/:favoriteId", authentication(), deleteFavoritePlace)

routr.post("/createNegotiation/:orderId", authentication(), createNegotiation)
routr.delete("/cancelBooking/:bookingId", authentication(), cancelBooking)

routr.post("/acceptNegotiationByClient/:orderId", authentication(), acceptNegotiationByClient)
routr.get("/getMyInfo", authentication(), getMyInfo)

routr.post("/createContest",  createContest)


routr.post("/createComplaintttt", authentication(), createComplaintttt)

routr.get("/getClientReviews", authentication(), getClientReviews)

routr.get("/getSubCategoriesWithDiscount", authentication(), getSubCategoriesWithDiscount)

routr.get("/getProviderProfile", authentication(), getProviderProfile)

routr.post("/sendNotificationById", sendNotificationById)


routr.post("/CreateBranch", CreateBranch)

routr.post("/cancelOrder/:orderId", authentication(), cancelOrder)
routr.post("/addFavoritePlace", authentication(), addFavoritePlace)

routr.post("/createComplaint", authentication(), createComplaint)

routr.post("/updateUserLanguage", authentication(), updateUserLanguage)

routr.post("/reviewDeliveryAccount", reviewDeliveryAccount)

routr.get("/getAllComplaintsadmin", getAllComplaintsadmin)

routr.get("/getMyPendingWithdrawRequestsAdmin", getMyPendingWithdrawRequestsAdmin)

routr.get("/getUserNotifications/:userId", getUserNotifications)

routr.post("/blockUser", blockUser)

routr.post("/verifyOtpControllerProvider", verifyOtpControllerProvider)

routr.get("/getCategories", getCategories)

routr.post("/unblockUser", unblockUser)


routr.post("/markAllNotificationsAsReadd/:userId", markAllNotificationsAsReadd)

routr.get("/getCompletedOrders", getCompletedOrders)


routr.post("/createProviderBranch", authentication(), createProviderBranch)
routr.get("/getAllProviderBranches", authentication(), getAllProviderBranches)


routr.delete("/DeleteService/:serviceId", authentication(), DeleteService)

routr.get("/getServicesByProviderBranch/:branchId", authentication(), getServicesByProviderBranch)

routr.get("/getCategoriesforUser", authentication(), getCategoriesforUser)


routr.post("/CreateService", authentication(),
    uploadCloudFile(fileValidationTypes.image).array("images"),
    CreateService)



routr.put("/UpdateService/:serviceId", authentication(),
    uploadCloudFile(fileValidationTypes.image).array("images"),
    UpdateService)



routr.put("/UpdateBranch/:id", UpdateBranch)

routr.get("/getServicesBySubCategory", authentication(), getServicesBySubCategory)

routr.get("/getClientBookings", authentication(), getClientBookings)

routr.post("/createBooking", authentication(), createBooking)

routr.delete("/DeleteBranch/:id", DeleteBranch)

routr.get("/getAllComplaints", getAllComplaints)
routr.get("/GetAllBranches", GetAllBranches)
routr.get("/GetBranchById/:id", GetBranchById)


routr.get("/getDriverPaymentsSummaryADMIN/:id", getDriverPaymentsSummaryADMIN)

routr.post("/resetSucceededPayments", authentication(), resetSucceededPayments)

routr.post("/createWithdrawRequest", authentication(), createWithdrawRequest)


routr.post("/reviewWithdrawRequest", authentication(), reviewWithdrawRequest)


routr.get("/getDeliveryHistory", authentication(), getDeliveryHistory)

routr.get("/getDriverPaymentsSummary", authentication(), getDriverPaymentsSummary)

routr.get("/getMyPendingWithdrawRequests", authentication(), getMyPendingWithdrawRequests)

routr.get("/getAllWithdrawRequests", getAllWithdrawRequests)

routr.get("/getMyActiveOrdersForDelivery", authentication(), getMyActiveOrdersForDelivery)

routr.get("/getMyFavoritePlaces", authentication(), getMyFavoritePlaces)
routr.post("/verifyPayment",authentication() ,verifyPayment)

routr.get("/getAllImages", getAllImages)
routr.get("/getSupermarket", getSupermarket)
routr.get("/getSupermarketSections/:id", getSupermarketSections)
routr.post("/addSection/:supermarketId",authentication(), addSection)
routr.post("/createOrder",authentication() ,createOrder)
routr.post("/loginAdmin", loginAdmin)
routr.post("/markAllNotificationsAsReadDoctor/:doctorId", markAllNotificationsAsReadDoctor)
routr.post("/createAppointment", authentication(),createAppointment)

routr.get("/getRestaurants", getRestaurants)
routr.get("/getNotificationsByUser/:userId", getNotificationsByUser)
routr.get("/getReports", getReports)
routr.post("/createReport", createReport)
routr.patch("/updateUser/:id", updateUser)
routr.get("/findNearbyDrivers", findNearbyDrivers)
routr.get("/getDriverHistory/:driverId", getDriverHistory)
routr.get("/getNotificationsByDoctor/:doctorId", getNotificationsByDoctor)
routr.get("/getDoctorAppointments/:doctorId", getDoctorAppointments)



routr.get("/getUserOrders", getUserOrders)

routr.get("/getDriverStats/:driverId", getDriverStats)


routr.get("/getDriverOrdersStats/:driverId", getDriverOrdersStats)

routr.get("/getManagerRestaurants", authentication(),getManagerRestaurants)
routr.get("/getOwnerRestaurants", authentication(), getOwnerRestaurants)
routr.get("/getMyRestaurantsProducts/:restaurantId", authentication(), getMyRestaurantsProducts)
routr.get("/getProductsByRestaurant/:restaurantId", getProductsByRestaurant)
routr.get("/getUserRentalProperties", authentication(), getUserRentalProperties)

routr.get("/getRestaurantOrders/:restaurantId", getRestaurantOrders)
routr.patch("/updateOrderStatusSupermarket/:orderId", uploadCloudFile([
    ...fileValidationTypes.image,
    ...fileValidationTypes.document
]).fields([
    { name: "image", maxCount: 10 } // صور العقار
]), updateOrderStatusSupermarket)

routr.post(
    "/createService",
    uploadCloudFile(fileValidationTypes.image).fields([{ name: "servicePicture", maxCount: 1 }]),
    createService
);


routr.post(
    "/createPaidService",
    authentication(),
    uploadCloudFile(fileValidationTypes.image).fields([{ name: "invoiceImage", maxCount: 1 }]),
    createPaidService
);

routr.post(
    "/createPaidServiceDrivers",
    authentication(),
    uploadCloudFile(fileValidationTypes.image).fields([{ name: "invoiceImage", maxCount: 1 }]),
    createPaidServiceDrivers
);


routr.patch(
    "/updateProductsupermarket/:id",
    authentication(),
    uploadCloudFile(fileValidationTypes.image).fields([{ name: "images", maxCount: 10 }]),
    updateProductsupermarket
);



routr.patch(
    "/updateService/:id",
    uploadCloudFile(fileValidationTypes.image).fields([{ name: "servicePicture", maxCount: 1 }]),
    updateService
);
routr.post("/addAuthorizedUser", authentication(), addAuthorizedUser)
routr.get("/getAcceptedOrders", getAcceptedOrders)
routr.get("/getServices", getServices)
routr.get("/getSupermarketOrders/:supermarketId", getSupermarketOrders)
routr.get("/getSupermarketNotifications/:supermarketId", getSupermarketNotifications)
routr.post("/createOrderSupermarket", authentication(), createOrderSupermarket)
routr.get("/getMyProfile", authentication(), getMyProfile)
routr.get("/getAccessibleSupermarket", authentication(), getAccessibleSupermarket)

routr.get("/getSupermarketWithSectionsAndProducts/:supermarketId", authentication(), getSupermarketWithSectionsAndProducts)

routr.post("/addAuthorizedUserToSupermarket", authentication(), addAuthorizedUserToSupermarket)


routr.patch("/updateUserByOwner/:id", authentication(), updateUserByOwner)
routr.delete("/deleteUserByOwner/:userId", authentication(), deleteUserByOwner)
routr.get("/getMyDoctorProfile", authentication(), getMyDoctorProfile)
routr.delete("/deleteDoctor/:id", authentication(), deleteDoctor)
routr.post("/registerRestaurant", registerRestaurant)

routr.post("/verifyOTP", verifyOTP)


routr.patch("/updateSection/:id", authentication(), updateSection)

routr.delete("/deleteSection/:id", authentication(), deleteSection)

routr.delete("/deleteProducts/:id", authentication(), deleteProducts)

routr.post("/createOrUpdateSettings", createOrUpdateSettings)
routr.get("/getSettings", getSettings)
routr.post("/forgetPassword", forgetPassword)
routr.delete("/deleteAppSettings", deleteAppSettings)

routr.delete("/deleteProduct/:id",authentication() ,deleteProduct)

routr.get("/getAppSettingsAdmin", getAppSettingsAdmin)

routr.patch(
    "/updateProduct/:id",
    authentication(),
    uploadCloudFile([...fileValidationTypes.image]).fields([
        { name: "images", maxCount: 10 }
    ]),
    updateProduct
);


routr.patch(
    "/updateRestaurant/:id",
    authentication(),
    uploadCloudFile([
        ...fileValidationTypes.image,
        ...fileValidationTypes.document
    ]).fields([
        { name: "image", maxCount: 1 },          // الصورة الرئيسية للمطعم
        { name: "menuImages", maxCount: 10 }     // صور قائمة الطعام
    ]),
    updateRestaurant
);









routr.get("/getDeliveredOrdersByDriver", getDeliveredOrdersByDriver)
routr.get("/getRideRequestById/:driverId", getRideRequestById)
routr.get("/getAllSubscriptionPlans", getAllSubscriptionPlans)

routr.delete("/deleteSupermarket/:id",authentication() ,deleteSupermarket)


routr.patch("/updateRentalProperty/:id", authentication(),
    uploadCloudFile([
        ...fileValidationTypes.image,
        ...fileValidationTypes.document
    ]).fields([
        { name: "images", maxCount: 10 } // صور العقار
    ]),
    updateRentalProperty)
routr.post("/confirEachOtp", confirEachOtp)

routr.delete("/deleteRestaurant/:id",authentication() ,deleteRestaurant)

routr.post("/resetPassword",resetPassword)
routr.get("/getClinetHistory/:clientId", getClinetHistory)
routr.post("/login", login)

routr.get("/getDoctors", getDoctors)
routr.get("/getAllRentalProperties", getAllRentalProperties)
routr.post("/createBranch", authentication(), createBranch)
routr.delete("/deleteRentalProperty/:id", authentication(), deleteRentalProperty)
routr.post("/loginRestaurant", loginRestaurant)
routr.post("/resendOTP",resendOTP )
routr.post("/resetpassword", resetpassword) 
routr.patch("/resetPasswordphone", resetPasswordphone)
routr.post("/signupwithGmail", signupwithGmail)

routr.delete("/deleteUserByAdmin/userId", deleteUserByAdmin)

// routr.post("/confirmOTP", confirmOTP)
routr.post("/sendotpphone", sendotpphone)
routr.post("/confirmOTP", confirmOTP)

routr.get("/getNotificationsByRestaurant/:restaurantId", getNotificationsByRestaurant)

routr.patch(
    "/updateOrderStatus/:orderId",
    uploadCloudFile([
        ...fileValidationTypes.image,
        ...fileValidationTypes.document
    ]).fields([
        { name: "image", maxCount: 10 } // صور الفاتورة
    ]),
    updateOrderStatus
);

routr.get("/getAllNormalUsers", getAllNormalUsers)

routr.post("/createPaymentIntent", authentication(), createPaymentIntent)


routr.get("/getSupermarketAdmin", getSupermarketAdmin)
routr.get("/getPropertyBookings/:propertyId", getPropertyBookings)
routr.get("/getNotificationsByProperty/:propertyId", getNotificationsByProperty)
routr.patch("/markAllNotificationsAsReadProperty/:propertyId", markAllNotificationsAsReadProperty)
routr.get("/getAllServiceProviders", getAllServiceProviders)

routr.post("/getBranches", authentication(), getBranches)

routr.post("/createUserByOwner", authentication(), createUserByOwner)
routr.get("/getUsersByOwner", authentication(), getUsersByOwner)
routr.delete("/deleteMyAccount", authentication(), deleteMyAccount)


routr.post("/createPropertyBooking", authentication(), createPropertyBooking)

routr.get("/getMainGroupsForUser", authentication(), getMainGroupsForUser)

routr.get("/getMainGroupsWithSubGroups", authentication(), getMainGroupsWithSubGroups)

// routr.delete("/deleteBranch/:id", authentication(), deleteBranch)
routr.delete("/deleteAdminUser/:id", authentication(), deleteAdminUser)

routr.put("/updateBranch/:id", authentication(), updateBranch)
routr.post("/refreshToken", refreshToken)
routr.patch("/updateSubscriptionPlan/:id", updateSubscriptionPlan)
routr.delete("/deleteSubscriptionPlan/:id", deleteSubscriptionPlan)

routr.get("/getAllPaidServices", getAllPaidServices)
routr.get("/getAllPaidServiceDrivers", getAllPaidServiceDrivers)

routr.post("/createSubscriptionPlan", createSubscriptionPlan)
routr.patch("/updateSubscription/:userId", updateSubscription)

routr.post("/createMainGroup", authentication(), createMainGroup)
routr.get("/getMyCompactProfile", authentication(), getMyCompactProfile)

routr.post("/createSubGroup", authentication(), createSubGroup)
routr.post("/forgetpassword", forgetpassword)
routr.post("/forgetpasswordphone", forgetPasswordphone)
routr.post("/forgetPasswordphoneadmin", forgetPasswordphoneadmin)
routr.post("/loginwithGmail", loginwithGmail)
routr.delete("/deleteMyAccount", authentication(), deleteMyAccount)
routr.delete("/deleteMainGroup/:id", authentication(), deleteMainGroup)
routr.delete("/deletePermission/:id", authentication(), deletePermission)
routr.patch("/updatePermission/:id", authentication(), updatePermission)
routr.delete("/deleteSubGroup/:id", authentication(), deleteSubGroup)
routr.patch("/updateMainGroup/:id", authentication(), updateMainGroup)
routr.patch("/updateSubGroup/:id", authentication(), updateSubGroup)
routr.post("/createEvaluation", authentication(), createEvaluation)

routr.post("/createPermissions", createPermissions)
routr.post("/createMode",authentication(), createMode)
routr.post("/createQuestion", authentication(), createQuestion)
routr.post("/getMyEvaluations", authentication(), getMyEvaluations)
routr.get("/getMySubGroups", authentication(), getMySubGroups)
routr.delete("/deleteSingleQuestion/:mainId/:questionId", deleteSingleQuestion)
routr.patch("/updateSingleQuestion/:mainId/:questionId", updateSingleQuestion)
routr.get("/getEvaluations", authentication(), getEvaluations)
routr.get("/getQuestionsByMainGroups", authentication(), getQuestionsByMainGroups)
routr.get("/getAllPermissions", getAllPermissions)
routr.post("/markAllNotificationsAsRead/:restaurantId", markAllNotificationsAsRead)

routr.get("/getSubGroupsByMainGroup/:mainGroupId", authentication(), getSubGroupsByMainGroup)

routr.post("/createAdminUser",
    authentication(),
    uploadCloudFile(fileValidationTypes.image).fields([
        { name: "image", maxCount: 1 } // ✅ صورة واحدة فقط
    ]),
    createAdminUser
);


routr.patch("/updateAdminUser/:id",
    authentication(),
    uploadCloudFile(fileValidationTypes.image).fields([
        { name: "image", maxCount: 1 } // ✅ صورة واحدة فقط
    ]),
    updateAdminUser
);


routr.get("/getAllAdminUsers", authentication(), getAllAdminUsers)

routr.get("/getMyPendingOrders", authentication(), getMyPendingOrders)

routr.get("/getMyactiveOrders", authentication(), getMyactiveOrders)
routr.get("/getMycompletedOrders", authentication(), getMycompletedOrders)
routr.get("/getPendingOrdersForDelivery", authentication(), getPendingOrdersForDelivery)

routr.delete("/deleteKiloPrice/:id", deleteKiloPrice)
routr.patch("/updateKiloPrice/:id", updateKiloPrice)

routr.get("/getKiloPrice", getKiloPrice)

routr.post("/createKiloPrice", createKiloPrice)


routr.post("/updateUserLocation", authentication(), updateUserLocation)
routr.post(
    "/createOrderClient",
    authentication(), // تحقق من التوكن
    uploadCloudFile([
        ...fileValidationTypes.image,
        ...fileValidationTypes.document
    ]).fields([
        { name: "image", maxCount: 10 },
        { name: "menuImages", maxCount: 10 } // صور العقار
    ]),
    createOrderClient
);





export default routr