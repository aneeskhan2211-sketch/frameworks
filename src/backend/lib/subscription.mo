import Map "mo:core/Map";
import Time "mo:core/Time";
import Types "../types/subscription";
import Common "../types/common";

module {
  public func getProjectCount(userProjects : Map.Map<Common.UserId, Map.Map<Text, Common.Project>>, caller : Common.UserId) : Nat {
    switch (userProjects.get(caller)) {
      case (null) { 0 };
      case (?userMap) { userMap.size() };
    };
  };

  public func getSubscriptionTier(userSubscriptions : Map.Map<Common.UserId, Types.UserSubscription>, caller : Common.UserId) : Text {
    switch (userSubscriptions.get(caller)) {
      case (null) { "free" };
      case (?sub) {
        switch (sub.tier) {
          case (#free) { "free" };
          case (#pro) { "pro" };
          case (#business) { "business" };
        };
      };
    };
  };

  public func setSubscriptionTier(userSubscriptions : Map.Map<Common.UserId, Types.UserSubscription>, caller : Common.UserId, tier : Text) : () {
    let tierVariant = switch (tier) {
      case ("pro") { #pro };
      case ("business") { #business };
      case (_) { #free };
    };
    let subscription : Types.UserSubscription = {
      principal = caller;
      tier = tierVariant;
      updatedAt = Time.now();
    };
    userSubscriptions.add(caller, subscription);
  };

  public func canCreateProject(userProjects : Map.Map<Common.UserId, Map.Map<Text, Common.Project>>, userSubscriptions : Map.Map<Common.UserId, Types.UserSubscription>, caller : Common.UserId) : Bool {
    let tier = getSubscriptionTier(userSubscriptions, caller);
    if (tier == "pro" or tier == "business") {
      return true;
    };
    let count = getProjectCount(userProjects, caller);
    count < 3;
  };
};
