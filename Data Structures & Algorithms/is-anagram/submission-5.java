class Solution {
    public boolean isAnagram(String s, String t) {
        if(s.length() != t.length()) return false;
        String[] first = s.split("");
        String[] second = t.split("");
        Arrays.sort(first);
        Arrays.sort(second);
        for(int i=0;i<s.length();i++){
            if(!first[i].equals(second[i])) return false;
        }
        return true;
    }
}
