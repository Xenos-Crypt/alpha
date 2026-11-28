using System.Collections.Generic;
using UnityEngine;
namespace AnotherWorld.World
{
    public sealed class ResidentReputation : MonoBehaviour
    {
        static readonly List<ResidentReputation> residents=new List<ResidentReputation>();
        public bool Yabatan;
        public int StableId;
        double nextKindness;
        public string DisplayName=>Yabatan?"Yabatan believer":"Resident";
        void OnEnable(){residents.Add(this);}
        void OnDisable(){residents.Remove(this);}
        public static ResidentReputation Nearby(Vector3 point)
        {
            ResidentReputation best=null;float distance=2.5f;
            foreach(var resident in residents){if(!resident)continue;var walker=resident.GetComponent<Traffic.CrossingWalker>();if(walker&&walker.Health<=0)continue;float d=Vector3.Distance(point,resident.transform.position);if(d<distance){distance=d;best=resident;}}
            return best;
        }
        public string Greeting(ReputationRules rules)
        {
            int favor=rules.Favor(Yabatan);
            if(favor==0)return "Hello. We haven't formed an opinion of you yet.";
            if(favor<0)return "Your reputation worries us. Please keep your distance.";
            if(favor==1000)return Yabatan?"Welcome, Demon. You are revered among our believers.":"You are a Saint to our people.";
            if(favor>=500)return "Welcome, trusted friend.";
            return Yabatan?"The Church of Yabatan sees you as a friend.":"I've heard good things about you.";
        }
        public string BuyCoffee(NeighbourhoodPlayer player)
        {
            if(Vector3.Distance(player.transform.position,transform.position)>3)return "They are too far away.";
            if(Time.unscaledTimeAsDouble<nextKindness)return "Thank you, but I've just had one.";
            if(player.Coins<5)return "Coffee costs 5 coins.";
            player.Coins-=5;nextKindness=Time.unscaledTimeAsDouble+300;
            player.Reputation.Record(ReputationAction.Kindness,StableId);
            return "Thank you for the coffee.";
        }
    }
}
