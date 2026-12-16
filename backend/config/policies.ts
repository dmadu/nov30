/**
 * Policy mappings (sails.config.policies)
 *
 * Public endpoints are explicitly set to true. Authentication policies are added
 * by the token-auth task.
 */

module.exports.policies = {
  'health/*': true,
  'client-config/*': true,
};
