// ============================================================
// FitSync - Personalized Recommendations
// ============================================================
// Purpose:
// Connect the personalization feature builder with the
// recommendation engine.
//
// Flow:
//
// Authenticated User Data
//        ↓
// personalizationFeatures.js
//        ↓
// Unified User Features
//        ↓
// recommendationEngine.js
//        ↓
// Personalized Recommendations
//
// IMPORTANT:
// All recommendations are generated from the currently
// authenticated user's feature data.
// ============================================================


// ============================================================
// IMPORTS
// ============================================================

import buildPersonalizationFeatures
  from "./personalizationFeatures"

import {
  generateRecommendations
} from "./recommendationEngine"


// ============================================================
// BUILD PERSONALIZED RECOMMENDATIONS
// ============================================================

export const getPersonalizedRecommendations =
  async () => {

    try {

      // ======================================================
      // STEP 1
      // BUILD FEATURES FOR CURRENT USER
      // ======================================================

      const featureResult =
        await buildPersonalizationFeatures()


      // ======================================================
      // VALIDATE FEATURE RESULT
      // ======================================================

      if (
        !featureResult ||
        featureResult.success !== true ||
        !featureResult.features
      ) {

        return {

          success: false,

          recommendations: [],

          topRecommendation: null,

          summary: {

            total: 0,

            highPriority: 0,

            mediumPriority: 0,

            lowPriority: 0

          },

          features: null,

          error:
            featureResult?.error ||
            "Unable to build personalization features."

        }
      }


      // ======================================================
      // STEP 2
      // GENERATE RECOMMENDATIONS
      // ======================================================

      const recommendationResult =
        generateRecommendations(
          featureResult.features
        )


      // ======================================================
      // VALIDATE RECOMMENDATION RESULT
      // ======================================================

      if (
        !recommendationResult ||
        recommendationResult.success !== true
      ) {

        return {

          success: false,

          recommendations: [],

          topRecommendation: null,

          summary: {

            total: 0,

            highPriority: 0,

            mediumPriority: 0,

            lowPriority: 0

          },

          features:
            featureResult.features,

          error:
            recommendationResult?.error ||
            "Unable to generate personalized recommendations."

        }
      }


      // ======================================================
      // STEP 3
      // RETURN FINAL RESULT
      // ======================================================

      return {

        success: true,

        recommendations:
          Array.isArray(
            recommendationResult.recommendations
          )
            ? recommendationResult.recommendations
            : [],

        topRecommendation:
          recommendationResult.topRecommendation ||
          null,

        summary:
          recommendationResult.summary || {

            total: 0,

            highPriority: 0,

            mediumPriority: 0,

            lowPriority: 0

          },

        features:
          featureResult.features,

        error: null

      }

    }


    // ========================================================
    // ERROR HANDLING
    // ========================================================

    catch (error) {

      console.error(
        "Personalized Recommendations Error:",
        error
      )


      return {

        success: false,

        recommendations: [],

        topRecommendation: null,

        summary: {

          total: 0,

          highPriority: 0,

          mediumPriority: 0,

          lowPriority: 0

        },

        features: null,

        error:
          error?.message ||
          "Unable to generate personalized recommendations."

      }
    }
  }


// ============================================================
// GET TOP PERSONALIZED RECOMMENDATIONS
// ============================================================

export const getTopPersonalizedRecommendations =
  async (
    limit = 3
  ) => {

    try {

      // ======================================================
      // GET ALL PERSONALIZED RECOMMENDATIONS
      // ======================================================

      const result =
        await getPersonalizedRecommendations()


      // ======================================================
      // RETURN ERROR RESULT
      // ======================================================

      if (
        !result?.success
      ) {

        return result
      }


      // ======================================================
      // SAFE LIMIT
      // ======================================================

      const numericLimit =
        Number(
          limit
        )


      const safeLimit =
        Number.isFinite(
          numericLimit
        ) &&
        numericLimit > 0

          ? Math.floor(
              numericLimit
            )

          : 3


      // ======================================================
      // RETURN TOP RESULTS
      // ======================================================

      return {

        ...result,

        recommendations:
          result.recommendations
            .slice(
              0,
              safeLimit
            )

      }

    }


    catch (error) {

      console.error(
        "Top Personalized Recommendations Error:",
        error
      )


      return {

        success: false,

        recommendations: [],

        topRecommendation: null,

        summary: {

          total: 0,

          highPriority: 0,

          mediumPriority: 0,

          lowPriority: 0

        },

        features: null,

        error:
          error?.message ||
          "Unable to get top personalized recommendations."

      }
    }
  }


// ============================================================
// GET RECOMMENDATIONS BY CATEGORY
// ============================================================

export const getPersonalizedRecommendationsByCategory =
  async (
    category
  ) => {

    try {

      // ======================================================
      // GET ALL RECOMMENDATIONS
      // ======================================================

      const result =
        await getPersonalizedRecommendations()


      // ======================================================
      // RETURN ERROR RESULT
      // ======================================================

      if (
        !result?.success
      ) {

        return result
      }


      // ======================================================
      // VALIDATE CATEGORY
      // ======================================================

      if (
        !category
      ) {

        return {

          ...result,

          recommendations: []

        }
      }


      // ======================================================
      // NORMALIZE CATEGORY
      // ======================================================

      const categoryValue =
        String(
          category
        )
          .trim()
          .toLowerCase()


      // ======================================================
      // FILTER CATEGORY
      // ======================================================

      const filteredRecommendations =
        result.recommendations
          .filter(
            (recommendation) => {

              return (
                String(
                  recommendation?.category ||
                  ""
                )
                  .trim()
                  .toLowerCase() ===
                categoryValue
              )

            }
          )


      // ======================================================
      // RETURN FILTERED RESULT
      // ======================================================

      return {

        ...result,

        recommendations:
          filteredRecommendations

      }

    }


    catch (error) {

      console.error(
        "Category Recommendation Error:",
        error
      )


      return {

        success: false,

        recommendations: [],

        topRecommendation: null,

        summary: {

          total: 0,

          highPriority: 0,

          mediumPriority: 0,

          lowPriority: 0

        },

        features: null,

        error:
          error?.message ||
          "Unable to get category recommendations."

      }
    }
  }


// ============================================================
// GET DAILY STEPS RECOMMENDATION
// ============================================================

export const getDailyStepsRecommendation =
  async () => {

    try {

      const result =
        await getPersonalizedRecommendations()


      if (
        !result?.success
      ) {

        return result
      }


      const stepsRecommendation =
        result.recommendations
          .find(
            (recommendation) =>
              recommendation?.id ===
              "steps"
          )


      return {

        ...result,

        recommendations:
          stepsRecommendation
            ? [stepsRecommendation]
            : [],

        topRecommendation:
          stepsRecommendation ||
          null

      }

    }


    catch (error) {

      console.error(
        "Daily Steps Recommendation Error:",
        error
      )


      return {

        success: false,

        recommendations: [],

        topRecommendation: null,

        summary: {

          total: 0,

          highPriority: 0,

          mediumPriority: 0,

          lowPriority: 0

        },

        features: null,

        error:
          error?.message ||
          "Unable to get daily steps recommendation."

      }
    }
  }


// ============================================================
// GET DAILY ACTION
// ============================================================

export const getDailyActionRecommendation =
  async () => {

    try {

      const result =
        await getPersonalizedRecommendations()


      if (
        !result?.success
      ) {

        return result
      }


      const dailyAction =
        result.recommendations
          .find(
            (recommendation) =>
              recommendation?.id ===
              "daily_action"
          )


      return {

        ...result,

        recommendations:
          dailyAction
            ? [dailyAction]
            : [],

        topRecommendation:
          dailyAction ||
          null

      }

    }


    catch (error) {

      console.error(
        "Daily Action Recommendation Error:",
        error
      )


      return {

        success: false,

        recommendations: [],

        topRecommendation: null,

        summary: {

          total: 0,

          highPriority: 0,

          mediumPriority: 0,

          lowPriority: 0

        },

        features: null,

        error:
          error?.message ||
          "Unable to get daily action recommendation."

      }
    }
  }


// ============================================================
// GET RECOMMENDATION SUMMARY
// ============================================================

export const getRecommendationSummary =
  async () => {

    try {

      const result =
        await getPersonalizedRecommendations()


      if (
        !result?.success
      ) {

        return result
      }


      return {

        success: true,

        summary:
          result.summary || {

            total: 0,

            highPriority: 0,

            mediumPriority: 0,

            lowPriority: 0

          },

        topRecommendation:
          result.topRecommendation ||
          null,

        features:
          result.features

      }

    }


    catch (error) {

      console.error(
        "Recommendation Summary Error:",
        error
      )


      return {

        success: false,

        summary: {

          total: 0,

          highPriority: 0,

          mediumPriority: 0,

          lowPriority: 0

        },

        topRecommendation: null,

        features: null,

        error:
          error?.message ||
          "Unable to get recommendation summary."

      }
    }
  }


// ============================================================
// DEFAULT EXPORT
// ============================================================

export default
  getPersonalizedRecommendations