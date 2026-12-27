import {Router} from "express";
import { createEmployee, deleteEmployee, getEmployees, updateEmployee } from "../controllers/employeeControllers.js";
import { protect, protectAdmin } from "../middleware/auth.js";


const employeesRouter = Router();


employeesRouter.get("/",protect,protectAdmin, getEmployees)
employeesRouter.post("/",protect,protectAdmin, createEmployee)
employeesRouter.put("/:id",protect,protectAdmin, updateEmployee)
employeesRouter.delete("/:id",protect,protectAdmin, deleteEmployee)

export default employeesRouter;
/**we have created all 4 routes using that we can get employee details
 * we can create, update, delete the employee
 * right now this route is accessible by everyone, for that we have to create the middleware, using that we will protect this route and 
 * only admin can access this route
 * before that we create the Apis for authentication.
 */