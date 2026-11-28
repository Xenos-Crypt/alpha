using System;
using System.IO;
using System.Linq;
using UnityEditor;
using UnityEngine;
using AnotherWorld.World;
namespace AnotherWorld.Editor
{
    public static class WebsiteLocationAudit
    {
        [Serializable] public sealed class Location {public string name,kind,status;public float x,z;}
        [Serializable] public sealed class Catalogue {public string source,revision;public Location[] locations;}
        [Serializable] public sealed class Entry {public string sourceName,kind,status,unityName;public float sourceX,sourceZ,distance;}
        [Serializable] public sealed class Report {public string sourceRevision;public int sourceLocations,unityFacilities,nameCandidates,missingNames;public Entry[] locations;}
        static string Key(string value)=>new string((value??"").Where(char.IsLetterOrDigit).Select(char.ToLowerInvariant).ToArray());
        [MenuItem("Another World/Audit website location migration (Play Mode)")]
        public static void Run()
        {
            if(!Application.isPlaying||!CityServices.Instance)throw new InvalidOperationException("Enter Play Mode so the generated Unity facilities exist.");
            var asset=Resources.Load<TextAsset>("World/website-locations");if(!asset)throw new InvalidOperationException("Run Tools/export-website-locations.cjs first.");
            var source=JsonUtility.FromJson<Catalogue>(asset.text);var places=CityServices.Instance.Places.Where(p=>p).ToArray();
            var report=new Report{sourceRevision=source.revision,sourceLocations=source.locations.Length,unityFacilities=places.Length,locations=new Entry[source.locations.Length]};
            for(int i=0;i<source.locations.Length;i++)
            {
                var s=source.locations[i];var candidates=places.Where(p=>Key(p.Name)==Key(s.name)).OrderBy(p=>Vector2.Distance(new Vector2(s.x,s.z),new Vector2(p.Door.x,p.Door.z))).ToArray();
                var match=candidates.FirstOrDefault();
                report.locations[i]=new Entry{sourceName=s.name,kind=s.kind,sourceX=s.x,sourceZ=s.z,unityName=match?match.Name:"",distance=match?Vector2.Distance(new Vector2(s.x,s.z),new Vector2(match.Door.x,match.Door.z)):-1,status=match?"Name candidate - geometry and interactions need review":"No matching Unity facility name"};
                if(match)report.nameCandidates++;else report.missingNames++;
            }
            Directory.CreateDirectory("Logs");File.WriteAllText("Logs/website-location-audit.json",JsonUtility.ToJson(report,true));
            Debug.Log("Website location audit: "+report.sourceLocations+" source places, "+report.unityFacilities+" Unity facilities, "+report.nameCandidates+" name candidates. Names alone do not establish parity.");
        }
    }
}
