module {
  public type ProfileId = Nat;

  public type Profile = {
    id : ProfileId;
    name : Text;
    age : Nat;
    gender : Text;
    religion : Text;
    location : Text;
    bio : Text;
    photoUrl : Text;
  };

  public type ProfileFilter = {
    gender : ?Text;
    minAge : ?Nat;
    maxAge : ?Nat;
    religion : ?Text;
    location : ?Text;
  };
};
