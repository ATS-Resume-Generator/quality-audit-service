const Joi = require('joi');

const auditSchema = Joi.object({
    resume: Joi.string().required(),
    masterResume: Joi.string().required(),
});

const verifySchema = Joi.object({
    resume: Joi.string().required(),
    masterResume: Joi.string().required(),
});

const scoreSchema = Joi.object({
    resume: Joi.string().required(),
});

const detectHallucinationsSchema = Joi.object({
    resume: Joi.string().required(),
});

const compareSchema = Joi.object({
    originalResume: Joi.string().required(),
    generatedResume: Joi.string().required(),
});

const validateAudit = (req, res, next) => {
    const { error } = auditSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    next();
};

const validateVerify = (req, res, next) => {
    const { error } = verifySchema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    next();
};

const validateScore = (req, res, next) => {
    const { error } = scoreSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    next();
};

const validateDetectHallucinations = (req, res, next) => {
    const { error } = detectHallucinationsSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    next();
};

const validateCompare = (req, res, next) => {
    const { error } = compareSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    next();
};

module.exports = {
    validateAudit,
    validateVerify,
    validateScore,
    validateDetectHallucinations,
    validateCompare,
};