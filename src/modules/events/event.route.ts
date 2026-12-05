import { Router } from "express";
import { eventsController } from "./events.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const eventRouter = Router();

eventRouter.post("/", eventsController.createEventsBody);
eventRouter.get("/",authMiddleware.verifyToken, authMiddleware.authorizedRoles( "organizer"),eventsController.getEvents);
eventRouter.patch("/:id", eventsController.updateEventsController);
eventRouter.delete("/:id", eventsController.deleteEventsController);
eventRouter.get("/:id", eventsController.getSingleEventsController);

export default eventRouter;