import Types "types/profiles";
import ProfilesMixin "mixins/profiles-api";
import List "mo:core/List";

actor {
  let profiles = List.empty<Types.Profile>();
  var nextProfileId : Nat = 0;

  include ProfilesMixin(profiles);
};
