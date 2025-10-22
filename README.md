# Candicates Upload Application

## Exercise notes:

### Client side

pkgs: 
- angular v20
- rxjs
- material 
- Aungular reactive forms

###Data handling
The client consumes two endpoints, post candidate and get candidates. 
The candidate service combines the two sources. 
Calling get candidates on init and combining the result of post candidate. 

### Form
I did a small encapulation of a Formfield in order to make it resusable.


### Styles
I used css style from material examples

### Tests

I have created some generic and not so meaningful tests due to lack of time. Configuring the test suit took me more that expected.

### Serve side

I used the latest NestJs version. Kept it a small as possible. 
Two endpoings:

@POST candidate
@GET candidates

### Data handling
Instead of using any fancy solution, I decided to do it in more fun way :)
Candidates are stored in a json file located in the data folder. The @getCandidates enpoint reads this json file and return its content.

This approach is unefficient and problematic but for this particular ecxercise would work just well.

