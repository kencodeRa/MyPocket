import { Hono } from "hono";
import { loginController } from "./index"

const LogInroutes = new Hono()
.post("/login", loginController)

export default LogInroutes