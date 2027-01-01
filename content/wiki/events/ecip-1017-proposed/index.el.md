---
title: Προτείνεται η νομισματική πολιτική του ECIP-1017
summary: Στις 2016-11-20 ο Matthew Mazur δημιούργησε το ECIP-1017, το οποίο μειώνει τις ανταμοιβές μπλοκ του ETC κατά 20% κάθε 5.000.000 μπλοκ και περιορίζει την προσφορά σε όχι περισσότερα από 210,7 εκατομμύρια ETC.
caption: Κατατίθεται το πρόγραμμα έκδοσης 5M20.
translation: machine
---

Ο [[matthew-mazur]] δημιούργησε το [[ecip-1017]] στις 2016-11-20 ([ECIP-1017](https://ecips.ethereumclassic.org/ECIPs/ecip-1017)) και το άνοιξε ως pull request 20 στο αποθετήριο ECIPs του ethereumproject στις 05:35 UTC την επόμενη ημέρα ([GitHub](https://github.com/ethereumproject/ECIPs/pull/20)). Το ETC πλήρωνε τότε σταθερά 5 ETC ανά μπλοκ συν τις ανταμοιβές uncle, μια δομή που «θα συνεχιζόταν επ' αόριστον». Η πρόταση χωρίζει την αλυσίδα σε εποχές των 5.000.000 μπλοκ και μειώνει όλες τις ανταμοιβές κατά 20% με την είσοδο σε κάθε νέα εποχή, οπότε η ανταμοιβή μπλοκ πέφτει σε 4 ETC στην εποχή 2. Αν κάθε μπλοκ περιλάμβανε για πάντα δύο uncles, η προσφορά δεν θα ξεπερνούσε τα 210,7M ETC ([ECIP-1017](https://ecips.ethereumclassic.org/ECIPs/ecip-1017)).

Η πρόταση προέκυψε από μια συζήτηση για το πρόγραμμα προσφοράς. Στις 2016-10-31 ο [[carlos-graterol]] παρουσίασε δύο προηγούμενες επιλογές του Snaproll, μείωση 10% κάθε 3 εκατομμύρια μπλοκ ή μείωση 20% κάθε 6 εκατομμύρια, και οι δύο με στόχο ανώτατο όριο κοντά στα 210 εκατομμύρια ETC ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-31-monetary-policy)). Το ενημερωτικό δελτίο της 2016-11-22 ανακοίνωσε ότι η πρόταση «από τον @Snaproll είναι πλέον επίσημα διαθέσιμη ως ECIP-1017» και παρέπεμπε τους αναγνώστες στο κανάλι #monetary_policy στο Slack ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-11-22-newsletter)). Το pull request έγινε merge στις 2017-01-19 ([GitHub](https://github.com/ethereumproject/ECIPs/pull/20)).
