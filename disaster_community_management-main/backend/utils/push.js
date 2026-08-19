// Very simple in-memory list. For prod, persist to DB.
module.exports = {
  subscriptions: global.subscriptions || (global.subscriptions = [])
};
