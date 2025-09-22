// import { z } from "zod";


export const validate = (schema) => (req, res, next) => {
  try {
    if (schema.body) {
      try {
        req.body = schema.body.parse(req.body);
      } catch (error) {
        // return handleZodError(res, error, next);
        console.log("Error while validating zod schema body");
      }
    }

    if (schema.query) {
      try {
        req.query = schema.query.parse(req.query);
      } catch (error) {
        // return handleZodError(res, error, next);
        console.log("Error while validating zod schema query")
      }
    }

    if (schema.params) {
      try {
        req.params = schema.params.parse(req.params);
      } catch (error) {
        // return handleZodError(res, error, next);
        console.log("Error while validating zod schema params")
      }
    }

    next();
  } catch (error) {
    console.error("Unhandled validation error:", error);
    next(error);
  }
};

// function handleZodError(res, error, next) {
//   console.error(`[ZOD ERROR]:`, JSON.parse(error));
//   if (error instanceof z.ZodError) {
//     const err = JSON.parse(error);

//     const errorResponse = err.map((e) => {
//       return {
//         path: e.path.join("."),
//         message: e.message,
//       };
//     });

//     return next(new Response(false, "Validation Error", 400, errorResponse));
//   }

//   // If it's not a ZodError
//   return res.status(500).json({
//     success: false,
//     message: "Unexpected validation failure",
//     data: {},
//   });
// }
