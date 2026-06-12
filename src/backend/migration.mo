import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Int "mo:core/Int";
import Text "mo:core/Text";
import Order "mo:core/Order";

module {
  // Old types copied from .old/src/backend/main.mo
  type OldProject = {
    name : Text;
    lastModified : Int;
    elementCount : Nat;
    state : Text;
  };

  type OldProjectMetadata = {
    name : Text;
    lastModified : Int;
    elementCount : Nat;
  };

  type OldPreferences = {
    shellMode : Bool;
    renderMode : Text;
    beginnerMode : Bool;
    highContrast : Bool;
  };

  type OldActor = {
    userProjects : Map.Map<Principal, Map.Map<Text, OldProject>>;
    userPreferences : Map.Map<Principal, OldPreferences>;
  };

  // New types
  type NewProject = {
    name : Text;
    lastModified : Int;
    elementCount : Nat;
    state : Text;
  };

  type NewPreferences = {
    shellMode : Bool;
    renderMode : Text;
    beginnerMode : Bool;
    highContrast : Bool;
  };

  type SubscriptionTier = {
    #free;
    #pro;
    #business;
  };

  type UserSubscription = {
    principal : Principal;
    tier : SubscriptionTier;
    updatedAt : Int;
  };

  type NewActor = {
    userProjects : Map.Map<Principal, Map.Map<Text, NewProject>>;
    userPreferences : Map.Map<Principal, NewPreferences>;
    userSubscriptions : Map.Map<Principal, UserSubscription>;
  };

  public func run(old : OldActor) : NewActor {
    {
      userProjects = old.userProjects;
      userPreferences = old.userPreferences;
      userSubscriptions = Map.empty<Principal, UserSubscription>();
    };
  };
};
