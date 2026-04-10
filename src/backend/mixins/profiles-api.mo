import Types "../types/profiles";
import ProfileLib "../lib/profiles";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

mixin (profiles : List.List<Types.Profile>) {

  public query func getProfiles() : async [Types.Profile] {
    Runtime.trap("not implemented");
  };

  public query func getProfile(id : Types.ProfileId) : async ?Types.Profile {
    Runtime.trap("not implemented");
  };

  public query func filterProfiles(
    gender : ?Text,
    minAge : ?Nat,
    maxAge : ?Nat,
    religion : ?Text,
    location : ?Text
  ) : async [Types.Profile] {
    Runtime.trap("not implemented");
  };
};
