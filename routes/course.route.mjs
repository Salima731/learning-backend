import { Router } from "express";
import { createCourse, deleteCourse, editCourse, getCourseDetails, getCourses, getCoursesByProvider } from "../controller/course.controller.mjs";
import { Auth, authorizeRoles } from "../middleware/auth.mjs";

const courseRoute = Router();


courseRoute.post("/courses", Auth, authorizeRoles("provider"), createCourse);

courseRoute.get("/mycourses", getCourses);
courseRoute.get("/course/:courseId", getCourseDetails);


courseRoute.get("/courses/provider/:username", Auth, authorizeRoles("provider"), getCoursesByProvider);


courseRoute.patch("/edit-course/:courseId", Auth, authorizeRoles("provider","admin"), editCourse);


courseRoute.delete("/delete-course/:courseId", Auth, authorizeRoles("admin"), deleteCourse);

export default courseRoute;
