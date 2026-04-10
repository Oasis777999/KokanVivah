import Types "../types/profiles";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

module {
  public type Profile = Types.Profile;
  public type ProfileId = Types.ProfileId;
  public type ProfileFilter = Types.ProfileFilter;

  public func getAll(profiles : List.List<Profile>) : [Profile] {
    Runtime.trap("not implemented");
  };

  public func getById(profiles : List.List<Profile>, id : ProfileId) : ?Profile {
    Runtime.trap("not implemented");
  };

  public func filter(profiles : List.List<Profile>, f : ProfileFilter) : [Profile] {
    Runtime.trap("not implemented");
  };

  public func seedSampleData(profiles : List.List<Profile>, nextId : Nat) : Nat {
    Runtime.trap("not implemented");
  };
};
