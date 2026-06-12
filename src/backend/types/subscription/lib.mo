import Common "../common";

module {
  public type SubscriptionTier = {
    #free;
    #pro;
    #business;
  };

  public type UserSubscription = {
    principal : Common.UserId;
    tier : SubscriptionTier;
    updatedAt : Common.Timestamp;
  };
};
