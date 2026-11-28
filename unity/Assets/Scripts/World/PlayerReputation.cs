using UnityEngine;
namespace AnotherWorld.World
{
    // Local Unity prototype save; separate from browser saves and future signed-in profiles.
    public sealed class PlayerReputation : MonoBehaviour
    {
        public const string SaveKey="AnotherWorld.Unity.Reputation.v1";
        public static PlayerReputation Instance {get;private set;}
        public readonly ReputationRules Rules=new ReputationRules();
        bool dirty;
        void Awake(){Instance=this;Rules.Restore(PlayerPrefs.GetInt(SaveKey,0));}
        public void Record(ReputationAction action,int subject=0)
        {
            int delta=Rules.Record(action,subject,Time.unscaledTimeAsDouble);if(delta==0)return;
            PlayerPrefs.SetInt(SaveKey,Rules.Score);dirty=true;
            if(CityServices.Instance)CityServices.Instance.Notify("Reputation "+(delta>0?"+":"")+delta+" | "+Rules.Score+" "+Rules.Title);
        }
        void LateUpdate(){if(dirty){PlayerPrefs.Save();dirty=false;}}
        void OnApplicationPause(bool paused){if(paused&&dirty){PlayerPrefs.Save();dirty=false;}}
        void OnDestroy(){if(dirty)PlayerPrefs.Save();if(Instance==this)Instance=null;}
    }
}
