import Map "mo:core/Map";
import Types "../types/subscription";
import Common "../types/common";
import SubscriptionLib "../lib/subscription";

mixin (userProjects : Map.Map<Common.UserId, Map.Map<Text, Common.Project>>, userSubscriptions : Map.Map<Common.UserId, Types.UserSubscription>) {
  public query ({ caller }) func getProjectCount() : async Nat {
    SubscriptionLib.getProjectCount(userProjects, caller);
  };

  public query ({ caller }) func getSubscriptionTier() : async Text {
    SubscriptionLib.getSubscriptionTier(userSubscriptions, caller);
  };

  public shared ({ caller }) func setSubscriptionTier(tier : Text) : async () {
    SubscriptionLib.setSubscriptionTier(userSubscriptions, caller, tier);
  };

  public query ({ caller }) func canCreateProject() : async Bool {
    SubscriptionLib.canCreateProject(userProjects, userSubscriptions, caller);
  };
};
