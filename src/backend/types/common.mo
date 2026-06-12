module {
  public type UserId = Principal;
  public type Timestamp = Int;

  public type Project = {
    name : Text;
    lastModified : Int;
    elementCount : Nat;
    state : Text;
  };

  public type ProjectMetadata = {
    name : Text;
    lastModified : Int;
    elementCount : Nat;
  };
};
