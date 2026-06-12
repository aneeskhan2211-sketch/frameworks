import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Int "mo:core/Int";
import Text "mo:core/Text";
import Migration "migration";
import SubscriptionMixin "mixins/subscription-api";
import SubscriptionTypes "./types/subscription";
import Common "./types/common";
import MixinViews "mo:caffeineai-data-viewer/MixinViews";

(with migration = Migration.run)
actor {
  let userProjects = Map.empty<Principal, Map.Map<Text, Common.Project>>();
  let userPreferences = Map.empty<Principal, Preferences>();
  let userSubscriptions = Map.empty<Principal, SubscriptionTypes.UserSubscription>();

  include SubscriptionMixin(userProjects, userSubscriptions);
  include MixinViews();

  type Preferences = {
    shellMode : Bool;
    renderMode : Text;
    beginnerMode : Bool;
    highContrast : Bool;
  };

  // Project methods
  public shared ({ caller }) func saveProject(name : Text, state : Text, elementCount : Nat) : async () {
    let project : Common.Project = {
      name;
      lastModified = Time.now();
      elementCount;
      state;
    };

    let userMap = switch (userProjects.get(caller)) {
      case (null) { Map.empty<Text, Common.Project>() };
      case (?map) { map };
    };

    userMap.add(name, project);
    userProjects.add(caller, userMap);
  };

  public query ({ caller }) func loadProject(name : Text) : async Common.Project {
    switch (userProjects.get(caller)) {
      case (null) { Runtime.trap("Project not found") };
      case (?userMap) {
        switch (userMap.get(name)) {
          case (null) { Runtime.trap("Project not found") };
          case (?project) { project };
        };
      };
    };
  };

  public query ({ caller }) func listProjects() : async [Common.ProjectMetadata] {
    switch (userProjects.get(caller)) {
      case (null) { [] };
      case (?userMap) {
        userMap.values().toArray().map(
          func(p) {
            {
              name = p.name;
              lastModified = p.lastModified;
              elementCount = p.elementCount;
            };
          }
        ).sort(func(a, b) { Int.compare(b.lastModified, a.lastModified) });
      };
    };
  };

  public shared ({ caller }) func deleteProject(name : Text) : async () {
    switch (userProjects.get(caller)) {
      case (null) { Runtime.trap("Project not found") };
      case (?userMap) {
        if (userMap.containsKey(name)) {
          userMap.remove(name);
        } else {
          Runtime.trap("Project not found");
        };
      };
    };
  };

  // Preferences methods
  public shared ({ caller }) func savePreferences(prefs : Preferences) : async () {
    userPreferences.add(caller, prefs);
  };

  public query ({ caller }) func loadPreferences() : async Preferences {
    switch (userPreferences.get(caller)) {
      case (null) { Runtime.trap("Preferences not found") };
      case (?prefs) { prefs };
    };
  };
};
