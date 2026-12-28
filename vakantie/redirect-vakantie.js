"use strict";
const fragment = location.hash;
const preserved = /^#(?:stem|beheer)=[a-f0-9]{64}$/.test(fragment) || ["#opties","#stemmen","#results"].includes(fragment) ? fragment : "";
location.replace("https://optijonko.nl/"+preserved);
