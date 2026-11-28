using System;
using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using AnotherWorld.World;
using AnotherWorld.Traffic;
namespace AnotherWorld.Editor
{
    [InitializeOnLoad] public static class ReputationReview
    {
        const string Key="AnotherWorld.ReputationReview";
        static ReputationReview(){if(SessionState.GetBool(Key,false))EditorApplication.update+=Tick;}
        public static void Run(){SessionState.SetBool(Key+"hadSave",PlayerPrefs.HasKey(PlayerReputation.SaveKey));SessionState.SetInt(Key+"score",PlayerPrefs.GetInt(PlayerReputation.SaveKey));ProjectSetup.Setup();EditorSceneManager.OpenScene("Assets/Scenes/Neighbourhood.unity");SessionState.SetBool(Key,true);EditorApplication.update+=Tick;EditorApplication.EnterPlaymode();}
        static void Check(bool condition,string message){if(!condition)throw new Exception(message);}
        static void Tick()
        {
            EditorApplication.QueuePlayerLoopUpdate();if(!EditorApplication.isPlaying||Time.time<2||!CityServices.Instance||!CityServices.Instance.Player)return;
            int exit=0;
            try
            {
                var player=CityServices.Instance.Player;var reputation=player.Reputation;reputation.Rules.Restore(0);
                var residents=UnityEngine.Object.FindObjectsByType<ResidentReputation>(FindObjectsSortMode.None);ResidentReputation believer=null,citizen=null;
                foreach(var r in residents){if(r.Yabatan)believer=r;else citizen=r;}
                Check(believer&&citizen,"Missing citizen or Yabatan believer");
                reputation.Rules.Restore(-1);Check(believer.Greeting(reputation.Rules).Contains("friend")&&citizen.Greeting(reputation.Rules).Contains("worries"),"Dialogue does not reflect negative reputation");
                reputation.Rules.Restore(1000);Check(citizen.Greeting(reputation.Rules).Contains("Saint"),"Saint greeting missing");
                reputation.Rules.Restore(-1000);Check(believer.Greeting(reputation.Rules).Contains("Demon"),"Demon greeting missing");
                reputation.Rules.Restore(0);citizen.transform.position=player.transform.position+Vector3.forward;
                player.Coins=0;citizen.BuyCoffee(player);Check(reputation.Rules.Score==0,"Unpaid kindness rewarded");
                player.Coins=10;citizen.BuyCoffee(player);Check(player.Coins==5&&reputation.Rules.Score==1,"Paid kindness failed");
                citizen.BuyCoffee(player);Check(player.Coins==5&&reputation.Rules.Score==1,"Repeated kindness rewarded");
                Check(PlayerPrefs.GetInt(PlayerReputation.SaveKey)==1,"Score not persisted");
                var target=new GameObject("Reputation test target").AddComponent<CrossingWalker>();
                target.ApplyHit(5,Vector3.zero,0);Check(reputation.Rules.Score==1,"Non-player damage blamed on player");
                target.TrainingTarget=true;target.ApplyHit(5,Vector3.zero,0,true);Check(reputation.Rules.Score==1,"Training penalized");
                target.TrainingTarget=false;target.ApplyHit(5,Vector3.zero,0,true);target.ApplyHit(5,Vector3.zero,0,true);Check(reputation.Rules.Score==-9,"Assault deduplication failed");
                target.ApplyHit(200,Vector3.zero,0,true);Check(reputation.Rules.Score==-59,"Knockout penalty missing");
                HidrokClimate.Instance.RevealForArrival(false);
                Check(YabatanCompound.Root.gameObject.activeInHierarchy&&YabatanCompound.Believers.gameObject.activeInHierarchy,"Exterior compound or believers hidden by city cloak");
                Physics.SyncTransforms();
                for(int z=-60;z<=28;z+=2)Check(!Physics.CheckSphere(YabatanCompound.Origin+new Vector3(0,1.3f,z),.3f,~0,QueryTriggerInteraction.Ignore),"Yabatan entrance or central aisle obstructed at "+z);
                Check(Physics.CheckSphere(YabatanCompound.Origin+new Vector3(44,2,0),.2f),"Yabatan boundary has no collision");
                Check(YabatanCompound.InsideCathedral(YabatanCompound.Origin+new Vector3(0,1,10))&&!YabatanCompound.InsideCathedral(YabatanCompound.Origin+new Vector3(0,1,-26)),"Cathedral shelter bounds wrong");
                HidrokClimate.Instance.RevealForArrival(true);
                WebsiteLocationAudit.Run();
                Directory.CreateDirectory("Logs");File.WriteAllText("Logs/reputation-review.json","{\"passed\":true,\"residentCount\":"+residents.Length+"}");
                Debug.Log("PASS: Unity reputation, resident reactions, payment/cooldown, persistence and damage attribution");
            }
            catch(Exception error){Debug.LogException(error);exit=1;}
            finally
            {
                if(PlayerReputation.Instance)PlayerReputation.Instance.Rules.Restore(SessionState.GetInt(Key+"score",0));
                if(SessionState.GetBool(Key+"hadSave",false))PlayerPrefs.SetInt(PlayerReputation.SaveKey,SessionState.GetInt(Key+"score",0));else PlayerPrefs.DeleteKey(PlayerReputation.SaveKey);
                PlayerPrefs.Save();SessionState.SetBool(Key,false);EditorApplication.update-=Tick;EditorApplication.Exit(exit);
            }
        }
    }
}
