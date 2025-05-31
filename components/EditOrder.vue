<template>
    <div>
        <!-- Use a named slot for the trigger button -->
        <slot name="trigger" :openDrawer="openDrawer">
            <!-- Fallback if no slot is provided -->
            <a @click="drawer = true" class="text-link-1 opacity-75">View</a>
        </slot>
        <v-navigation-drawer v-model="drawer" fixed right width="1200" app>
            <div class="active" id="nc-timeline">
                <div class="charts-header mb-3">
                    <p class="charts-title-1">{{ title }}</p>
                    <a @click="drawer = false" class="charts-closer" title="Close"><i class="fas fa-times"></i></a>
                </div>
                <div class="co-slider active">
                    <div class="co-header mb-3 pb-3 border-bottom">
                        <div class="row align-items-center">
                            <div class="col-md-6">
                                <p class="co-title-1">Edit Order</p>
                            </div>
                            <div class="col-md-6 text-end">
                                <a href="javascript:" class="co-closer btn-bordered-1 me-2 d-inline-block"><i
                                        class="fas fa-times me-1"></i> Close</a>
                                <a href="javascript:" class="co-closer btn-blue-1 d-inline-block"><i
                                        class="fas fa-save me-1"></i>
                                    Save</a>
                            </div>
                        </div>
                    </div>
                    <p class="co-title-2 mb-3">Client Details</p>
                    <form action="" class="row g-3">
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="fw-semibold" for="">Full Name</label>
                                <input type="text" class="form-control shadow-none" placeholder="Enter Full Name">
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="fw-semibold" for="">Phone Number</label>
                                <div class="input-group ao-input-group">
                                    <div class="input-group-text">
                                        <select name="countryCode" class="cc-dropdown select2-hidden-accessible"
                                            id="countryCode" data-select2-id="select2-data-countryCode" tabindex="-1"
                                            aria-hidden="true">
                                            <option value="+1" data-select2-id="select2-data-6-s7f0">+1</option>
                                            <option value="+93">+93</option>
                                            <option value="+355">+355</option>
                                            <option value="+213">+213</option>
                                            <option value="+1684">+1684</option>
                                            <option value="+376">+376</option>
                                            <option value="+244">+244</option>
                                            <option value="+1264">+1264</option>
                                            <option value="+672">+672</option>
                                            <option value="+1268">+1268</option>
                                            <option value="+54">+54</option>
                                            <option value="+374">+374</option>
                                            <option value="+297">+297</option>
                                            <option value="+61">+61</option>
                                            <option value="+43">+43</option>
                                            <option value="+994">+994</option>
                                            <option value="+1242">+1242</option>
                                            <option value="+973">+973</option>
                                            <option value="+880">+880</option>
                                            <option value="+32">+32</option>
                                            <option value="+501">+501</option>
                                            <option value="+229">+229</option>
                                            <option value="+975">+975</option>
                                            <option value="+591">+591</option>
                                            <option value="+387">+387</option>
                                            <option value="+267">+267</option>
                                            <option value="+55">+55</option>
                                            <option value="+246">+246</option>
                                            <option value="+673">+673</option>
                                            <option value="+359">+359</option>
                                            <option value="+226">+226</option>
                                            <option value="+257">+257</option>
                                            <option value="+855">+855</option>
                                            <option value="+237">+237</option>
                                            <option value="+1">+1</option>
                                            <option value="+238">+238</option>
                                            <option value="+345">+345</option>
                                            <option value="+236">+236</option>
                                            <option value="+235">+235</option>
                                            <option value="+56">+56</option>
                                            <option value="+86">+86</option>
                                            <option value="+61">+61</option>
                                            <option value="+57">+57</option>
                                            <option value="+269">+269</option>
                                            <option value="+242">+242</option>
                                            <option value="+243">+243</option>
                                            <option value="+682">+682</option>
                                            <option value="+506">+506</option>
                                            <option value="+225">+225</option>
                                            <option value="+385">+385</option>
                                            <option value="+53">+53</option>
                                            <option value="+599">+599</option>
                                            <option value="+357">+357</option>
                                            <option value="+420">+420</option>
                                            <option value="+45">+45</option>
                                            <option value="+253">+253</option>
                                            <option value="+1767">+1767</option>
                                            <option value="+1809">+1809</option>
                                            <option value="+593">+593</option>
                                            <option value="+20">+20</option>
                                            <option value="+503">+503</option>
                                            <option value="+240">+240</option>
                                            <option value="+291">+291</option>
                                            <option value="+372">+372</option>
                                            <option value="+251">+251</option>
                                            <option value="+500">+500</option>
                                            <option value="+298">+298</option>
                                            <option value="+679">+679</option>
                                            <option value="+358">+358</option>
                                            <option value="+33">+33</option>
                                            <option value="+594">+594</option>
                                            <option value="+689">+689</option>
                                            <option value="+241">+241</option>
                                            <option value="+220">+220</option>
                                            <option value="+995">+995</option>
                                            <option value="+49">+49</option>
                                            <option value="+233">+233</option>
                                            <option value="+350">+350</option>
                                            <option value="+30">+30</option>
                                            <option value="+299">+299</option>
                                            <option value="+1473">+1473</option>
                                            <option value="+590">+590</option>
                                            <option value="+1671">+1671</option>
                                            <option value="+502">+502</option>
                                            <option value="+44">+44</option>
                                            <option value="+224">+224</option>
                                            <option value="+245">+245</option>
                                            <option value="+592">+592</option>
                                            <option value="+509">+509</option>
                                            <option value="+504">+504</option>
                                            <option value="+852">+852</option>
                                            <option value="+36">+36</option>
                                            <option value="+354">+354</option>
                                            <option value="+91">+91</option>
                                            <option value="+62">+62</option>
                                            <option value="+98">+98</option>
                                            <option value="+964">+964</option>
                                            <option value="+353">+353</option>
                                            <option value="+972">+972</option>
                                            <option value="+39">+39</option>
                                            <option value="+1876">+1876</option>
                                            <option value="+81">+81</option>
                                            <option value="+962">+962</option>
                                            <option value="+7">+7</option>
                                            <option value="+254">+254</option>
                                            <option value="+686">+686</option>
                                            <option value="+850">+850</option>
                                            <option value="+82">+82</option>
                                            <option value="+965">+965</option>
                                            <option value="+996">+996</option>
                                            <option value="+856">+856</option>
                                            <option value="+371">+371</option>
                                            <option value="+961">+961</option>
                                            <option value="+266">+266</option>
                                            <option value="+231">+231</option>
                                            <option value="+218">+218</option>
                                            <option value="+423">+423</option>
                                            <option value="+370">+370</option>
                                            <option value="+352">+352</option>
                                            <option value="+853">+853</option>
                                            <option value="+389">+389</option>
                                            <option value="+261">+261</option>
                                            <option value="+265">+265</option>
                                            <option value="+60">+60</option>
                                            <option value="+960">+960</option>
                                            <option value="+223">+223</option>
                                            <option value="+356">+356</option>
                                            <option value="+692">+692</option>
                                            <option value="+222">+222</option>
                                            <option value="+230">+230</option>
                                            <option value="+262">+262</option>
                                            <option value="+52">+52</option>
                                            <option value="+691">+691</option>
                                            <option value="+373">+373</option>
                                            <option value="+377">+377</option>
                                            <option value="+976">+976</option>
                                            <option value="+382">+382</option>
                                            <option value="+1664">+1664</option>
                                            <option value="+212">+212</option>
                                            <option value="+258">+258</option>
                                            <option value="+95">+95</option>
                                            <option value="+264">+264</option>
                                            <option value="+674">+674</option>
                                            <option value="+977">+977</option>
                                            <option value="+31">+31</option>
                                            <option value="+687">+687</option>
                                            <option value="+64">+64</option>
                                            <option value="+505">+505</option>
                                            <option value="+227">+227</option>
                                            <option value="+234">+234</option>
                                            <option value="+683">+683</option>
                                            <option value="+672">+672</option>
                                            <option value="+1670">+1670</option>
                                            <option value="+47">+47</option>
                                            <option value="+968">+968</option>
                                            <option value="+92">+92</option>
                                            <option value="+680">+680</option>
                                            <option value="+970">+970</option>
                                            <option value="+507">+507</option>
                                            <option value="+675">+675</option>
                                            <option value="+595">+595</option>
                                            <option value="+51">+51</option>
                                            <option value="+63">+63</option>
                                            <option value="+48">+48</option>
                                            <option value="+351">+351</option>
                                            <option value="+974">+974</option>
                                            <option value="+40">+40</option>
                                            <option value="+250">+250</option>
                                            <option value="+262">+262</option>
                                            <option value="+590">+590</option>
                                            <option value="+290">+290</option>
                                            <option value="+1869">+1869</option>
                                            <option value="+1758">+1758</option>
                                            <option value="+508">+508</option>
                                            <option value="+1784">+1784</option>
                                            <option value="+685">+685</option>
                                            <option value="+378">+378</option>
                                            <option value="+239">+239</option>
                                            <option value="+966">+966</option>
                                            <option value="+221">+221</option>
                                            <option value="+381">+381</option>
                                            <option value="+248">+248</option>
                                            <option value="+232">+232</option>
                                            <option value="+65">+65</option>
                                            <option value="+1721">+1721</option>
                                            <option value="+421">+421</option>
                                            <option value="+386">+386</option>
                                            <option value="+677">+677</option>
                                            <option value="+252">+252</option>
                                            <option value="+27">+27</option>
                                            <option value="+82">+82</option>
                                            <option value="+34">+34</option>
                                            <option value="+94">+94</option>
                                            <option value="+249">+249</option>
                                            <option value="+597">+597</option>
                                            <option value="+47">+47</option>
                                            <option value="+268">+268</option>
                                            <option value="+46">+46</option>
                                            <option value="+41">+41</option>
                                            <option value="+963">+963</option>
                                            <option value="+886">+886</option>
                                            <option value="+992">+992</option>
                                            <option value="+255">+255</option>
                                            <option value="+66">+66</option>
                                            <option value="+228">+228</option>
                                            <option value="+690">+690</option>
                                            <option value="+676">+676</option>
                                            <option value="+1868">+1868</option>
                                            <option value="+216">+216</option>
                                            <option value="+90">+90</option>
                                            <option value="+993">+993</option>
                                            <option value="+1649">+1649</option>
                                            <option value="+688">+688</option>
                                            <option value="+256">+256</option>
                                            <option value="+380">+380</option>
                                            <option value="+971">+971</option>
                                            <option value="+44">+44</option>
                                            <option value="+1">+1</option>
                                            <option value="+598">+598</option>
                                            <option value="+998">+998</option>
                                            <option value="+678">+678</option>
                                            <option value="+379">+379</option>
                                            <option value="+58">+58</option>
                                            <option value="+84">+84</option>
                                            <option value="+681">+681</option>
                                            <option value="+212">+212</option>
                                            <option value="+967">+967</option>
                                            <option value="+260">+260</option>
                                            <option value="+263">+263</option>
                                        </select><span class="select2 select2-container select2-container--default"
                                            dir="ltr" data-select2-id="select2-data-5-ude0" style="width: 67.2px;"><span
                                                class="selection"><span
                                                    class="select2-selection select2-selection--single" role="combobox"
                                                    aria-haspopup="true" aria-expanded="false" tabindex="0"
                                                    aria-disabled="false"
                                                    aria-labelledby="select2-countryCode-container"
                                                    aria-controls="select2-countryCode-container"><span
                                                        class="select2-selection__rendered"
                                                        id="select2-countryCode-container" role="textbox"
                                                        aria-readonly="true" title="+1">+1</span><span
                                                        class="select2-selection__arrow" role="presentation"><b
                                                            role="presentation"></b></span></span></span><span
                                                class="dropdown-wrapper" aria-hidden="true"></span></span>
                                    </div>
                                    <input type="text" class="form-control shadow-none"
                                        placeholder="Enter Phone Number">
                                </div>
                            </div>
                        </div>
                        <div class="col-md-12">
                            <div class="form-group">
                                <label class="fw-semibold" for="">Home Address</label>
                                <input type="text" class="form-control shadow-none" placeholder="Enter Home Address">
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="fw-semibold" for="">City</label>
                                <input type="text" class="form-control shadow-none" placeholder="Enter City">
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="fw-semibold" for="">Postal Code</label>
                                <input type="text" class="form-control shadow-none" placeholder="Enter Postal Code">
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="fw-semibold" for="">Country</label>
                                <select class="form-control select-control-1 shadow-none select2-hidden-accessible"
                                    name="country" id="countries" data-select2-id="select2-data-countries" tabindex="-1"
                                    aria-hidden="true">
                                    <option value="" data-select2-id="select2-data-8-tktb">Select Country</option>
                                    <option value="AF">Afghanistan</option>
                                    <option value="AL">Albania</option>
                                    <option value="DZ">Algeria</option>
                                    <option value="AS">American Samoa</option>
                                    <option value="AD">Andorra</option>
                                    <option value="AO">Angola</option>
                                    <option value="AI">Anguilla</option>
                                    <option value="AQ">Antarctica</option>
                                    <option value="AG">Antigua and Barbuda</option>
                                    <option value="AR">Argentina</option>
                                    <option value="AM">Armenia</option>
                                    <option value="AW">Aruba</option>
                                    <option value="AU">Australia</option>
                                    <option value="AT">Austria</option>
                                    <option value="AZ">Azerbaijan</option>
                                    <option value="BS">Bahamas</option>
                                    <option value="BH">Bahrain</option>
                                    <option value="BD">Bangladesh</option>
                                    <option value="BB">Barbados</option>
                                    <option value="BY">Belarus</option>
                                    <option value="BE">Belgium</option>
                                    <option value="BZ">Belize</option>
                                    <option value="BJ">Benin</option>
                                    <option value="BM">Bermuda</option>
                                    <option value="BT">Bhutan</option>
                                    <option value="BO">Bolivia</option>
                                    <option value="BA">Bosnia and Herzegovina</option>
                                    <option value="BW">Botswana</option>
                                    <option value="BR">Brazil</option>
                                    <option value="BN">Brunei</option>
                                    <option value="BG">Bulgaria</option>
                                    <option value="BF">Burkina Faso</option>
                                    <option value="BI">Burundi</option>
                                    <option value="CV">Cabo Verde</option>
                                    <option value="KH">Cambodia</option>
                                    <option value="CM">Cameroon</option>
                                    <option value="CA">Canada</option>
                                    <option value="KY">Cayman Islands</option>
                                    <option value="CF">Central African Republic</option>
                                    <option value="TD">Chad</option>
                                    <option value="CL">Chile</option>
                                    <option value="CN">China</option>
                                    <option value="CO">Colombia</option>
                                    <option value="KM">Comoros</option>
                                    <option value="CG">Congo</option>
                                    <option value="CR">Costa Rica</option>
                                    <option value="HR">Croatia</option>
                                    <option value="CU">Cuba</option>
                                    <option value="CY">Cyprus</option>
                                    <option value="CZ">Czechia</option>
                                    <option value="DK">Denmark</option>
                                    <option value="DJ">Djibouti</option>
                                    <option value="DM">Dominica</option>
                                    <option value="DO">Dominican Republic</option>
                                    <option value="EC">Ecuador</option>
                                    <option value="EG">Egypt</option>
                                    <option value="SV">El Salvador</option>
                                    <option value="GQ">Equatorial Guinea</option>
                                    <option value="ER">Eritrea</option>
                                    <option value="EE">Estonia</option>
                                    <option value="SZ">Eswatini</option>
                                    <option value="ET">Ethiopia</option>
                                    <option value="FJ">Fiji</option>
                                    <option value="FI">Finland</option>
                                    <option value="FR">France</option>
                                    <option value="GA">Gabon</option>
                                    <option value="GM">Gambia</option>
                                    <option value="GE">Georgia</option>
                                    <option value="DE">Germany</option>
                                    <option value="GH">Ghana</option>
                                    <option value="GR">Greece</option>
                                    <option value="GD">Grenada</option>
                                    <option value="GT">Guatemala</option>
                                    <option value="GN">Guinea</option>
                                    <option value="GW">Guinea-Bissau</option>
                                    <option value="GY">Guyana</option>
                                    <option value="HT">Haiti</option>
                                    <option value="HN">Honduras</option>
                                    <option value="HU">Hungary</option>
                                    <option value="IS">Iceland</option>
                                    <option value="IN">India</option>
                                    <option value="ID">Indonesia</option>
                                    <option value="IR">Iran</option>
                                    <option value="IQ">Iraq</option>
                                    <option value="IE">Ireland</option>
                                    <option value="IL">Israel</option>
                                    <option value="IT">Italy</option>
                                    <option value="JM">Jamaica</option>
                                    <option value="JP">Japan</option>
                                    <option value="JO">Jordan</option>
                                    <option value="KZ">Kazakhstan</option>
                                    <option value="KE">Kenya</option>
                                    <option value="KI">Kiribati</option>
                                    <option value="KP">Korea (North)</option>
                                    <option value="KR">Korea (South)</option>
                                    <option value="KW">Kuwait</option>
                                    <option value="KG">Kyrgyzstan</option>
                                    <option value="LA">Laos</option>
                                    <option value="LV">Latvia</option>
                                    <option value="LB">Lebanon</option>
                                    <option value="LS">Lesotho</option>
                                    <option value="LR">Liberia</option>
                                    <option value="LY">Libya</option>
                                    <option value="LI">Liechtenstein</option>
                                    <option value="LT">Lithuania</option>
                                    <option value="LU">Luxembourg</option>
                                    <option value="MG">Madagascar</option>
                                    <option value="MW">Malawi</option>
                                    <option value="MY">Malaysia</option>
                                    <option value="MV">Maldives</option>
                                    <option value="ML">Mali</option>
                                    <option value="MT">Malta</option>
                                    <option value="MH">Marshall Islands</option>
                                    <option value="MR">Mauritania</option>
                                    <option value="MU">Mauritius</option>
                                    <option value="MX">Mexico</option>
                                    <option value="FM">Micronesia</option>
                                    <option value="MD">Moldova</option>
                                    <option value="MC">Monaco</option>
                                    <option value="MN">Mongolia</option>
                                    <option value="ME">Montenegro</option>
                                    <option value="MA">Morocco</option>
                                    <option value="MZ">Mozambique</option>
                                    <option value="MM">Myanmar</option>
                                    <option value="NA">Namibia</option>
                                    <option value="NR">Nauru</option>
                                    <option value="NP">Nepal</option>
                                    <option value="NL">Netherlands</option>
                                    <option value="NZ">New Zealand</option>
                                    <option value="NI">Nicaragua</option>
                                    <option value="NE">Niger</option>
                                    <option value="NG">Nigeria</option>
                                    <option value="MK">North Macedonia</option>
                                    <option value="NO">Norway</option>
                                    <option value="OM">Oman</option>
                                    <option value="PK">Pakistan</option>
                                    <option value="PW">Palau</option>
                                    <option value="PS">Palestine</option>
                                    <option value="PA">Panama</option>
                                    <option value="PG">Papua New Guinea</option>
                                    <option value="PY">Paraguay</option>
                                    <option value="PE">Peru</option>
                                    <option value="PH">Philippines</option>
                                    <option value="PL">Poland</option>
                                    <option value="PT">Portugal</option>
                                    <option value="QA">Qatar</option>
                                    <option value="RO">Romania</option>
                                    <option value="RU">Russia</option>
                                    <option value="RW">Rwanda</option>
                                    <option value="WS">Samoa</option>
                                    <option value="SM">San Marino</option>
                                    <option value="ST">Sao Tome and Principe</option>
                                    <option value="SA">Saudi Arabia</option>
                                    <option value="SN">Senegal</option>
                                    <option value="RS">Serbia</option>
                                    <option value="SC">Seychelles</option>
                                    <option value="SL">Sierra Leone</option>
                                    <option value="SG">Singapore</option>
                                    <option value="SK">Slovakia</option>
                                    <option value="SI">Slovenia</option>
                                    <option value="SB">Solomon Islands</option>
                                    <option value="SO">Somalia</option>
                                    <option value="ZA">South Africa</option>
                                    <option value="ES">Spain</option>
                                    <option value="LK">Sri Lanka</option>
                                    <option value="SD">Sudan</option>
                                    <option value="SR">Suriname</option>
                                    <option value="SE">Sweden</option>
                                    <option value="CH">Switzerland</option>
                                    <option value="SY">Syria</option>
                                    <option value="TW">Taiwan</option>
                                    <option value="TJ">Tajikistan</option>
                                    <option value="TZ">Tanzania</option>
                                    <option value="TH">Thailand</option>
                                    <option value="TL">Timor-Leste</option>
                                    <option value="TG">Togo</option>
                                    <option value="TO">Tonga</option>
                                    <option value="TT">Trinidad and Tobago</option>
                                    <option value="TN">Tunisia</option>
                                    <option value="TR">Turkey</option>
                                    <option value="TM">Turkmenistan</option>
                                    <option value="TV">Tuvalu</option>
                                    <option value="UG">Uganda</option>
                                    <option value="UA">Ukraine</option>
                                    <option value="AE">United Arab Emirates</option>
                                    <option value="GB">United Kingdom</option>
                                    <option value="US">United States</option>
                                    <option value="UY">Uruguay</option>
                                    <option value="UZ">Uzbekistan</option>
                                    <option value="VU">Vanuatu</option>
                                    <option value="VE">Venezuela</option>
                                    <option value="VN">Vietnam</option>
                                    <option value="YE">Yemen</option>
                                    <option value="ZM">Zambia</option>
                                    <option value="ZW">Zimbabwe</option>
                                </select><span class="select2 select2-container select2-container--default" dir="ltr"
                                    data-select2-id="select2-data-7-qbwq" style="width: 612.2px;"><span
                                        class="selection"><span class="select2-selection select2-selection--single"
                                            role="combobox" aria-haspopup="true" aria-expanded="false" tabindex="0"
                                            aria-disabled="false" aria-labelledby="select2-countries-container"
                                            aria-controls="select2-countries-container"><span
                                                class="select2-selection__rendered" id="select2-countries-container"
                                                role="textbox" aria-readonly="true" title="Select Country">Select
                                                Country</span><span class="select2-selection__arrow"
                                                role="presentation"><b
                                                    role="presentation"></b></span></span></span><span
                                        class="dropdown-wrapper" aria-hidden="true"></span></span>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="fw-semibold" for="">Province</label>
                                <select class="form-control select-control-1 shadow-none select2-hidden-accessible"
                                    name="province" id="province1" data-select2-id="select2-data-province1"
                                    tabindex="-1" aria-hidden="true">
                                    <option value="" data-select2-id="select2-data-10-jkim">Select Province</option>
                                    <option value="AF">Province 1</option>
                                    <option value="AL">Province 2</option>
                                    <option value="DZ">Province 3</option>
                                    <option value="AS">Province 4</option>
                                    <option value="AD">Province 5</option>
                                    <option value="AO">Province 6</option>
                                    <option value="AI">Province 7</option>
                                </select><span class="select2 select2-container select2-container--default" dir="ltr"
                                    data-select2-id="select2-data-9-s4t7" style="width: 612.2px;"><span
                                        class="selection"><span class="select2-selection select2-selection--single"
                                            role="combobox" aria-haspopup="true" aria-expanded="false" tabindex="0"
                                            aria-disabled="false" aria-labelledby="select2-province1-container"
                                            aria-controls="select2-province1-container"><span
                                                class="select2-selection__rendered" id="select2-province1-container"
                                                role="textbox" aria-readonly="true" title="Select Province">Select
                                                Province</span><span class="select2-selection__arrow"
                                                role="presentation"><b
                                                    role="presentation"></b></span></span></span><span
                                        class="dropdown-wrapper" aria-hidden="true"></span></span>
                            </div>
                        </div>
                    </form>
                    <p class="co-title-2 mt-4 mb-2">Packages</p>
                    <div class="row g-3">
                        <div class="col-md-6">
                            <label class="ado-package-item" for="checkmark1">
                                <input type="checkbox" name="" id="checkmark1" class="ado-package-check">
                                <div class="ado-package-item-left"></div>
                                <div class="ado-package-item-center">
                                    <p class="ado-package-price">$50</p>
                                </div>
                                <div class="ado-package-item-right">
                                    <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-decrease"><i
                                            class="fas fa-minus"></i></a>
                                    <div class="input-group ado-package-item-input-group">
                                        <input type="text" class="form-control shadow-none px-3 ado-package-item-input"
                                            aria-label="Quantity" value="0.40">
                                        <select class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                                            aria-label="Measure">
                                            <option value="gm" selected="">gm</option>
                                            <option value="kg">kg</option>
                                        </select>
                                    </div>
                                    <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-increase"><i
                                            class="fas fa-plus"></i></a>
                                </div>
                            </label>
                        </div>
                        <div class="col-md-6">
                            <label class="ado-package-item" for="checkmark2">
                                <input type="checkbox" name="" id="checkmark2" class="ado-package-check">
                                <div class="ado-package-item-left"></div>
                                <div class="ado-package-item-center">
                                    <p class="ado-package-price">$100</p>
                                </div>
                                <div class="ado-package-item-right">
                                    <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-decrease"><i
                                            class="fas fa-minus"></i></a>
                                    <div class="input-group ado-package-item-input-group">
                                        <input type="text" class="form-control shadow-none px-3 ado-package-item-input"
                                            aria-label="Quantity" value="0.90">
                                        <select class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                                            aria-label="Measure">
                                            <option value="gm">gm</option>
                                            <option value="kg" selected="">kg</option>
                                        </select>
                                    </div>
                                    <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-increase"><i
                                            class="fas fa-plus"></i></a>
                                </div>
                            </label>
                        </div>
                        <div class="col-md-6">
                            <label class="ado-package-item" for="checkmark3">
                                <input type="checkbox" name="" id="checkmark3" class="ado-package-check">
                                <div class="ado-package-item-left"></div>
                                <div class="ado-package-item-center">
                                    <p class="ado-package-price">$300</p>
                                    <small class="fw-semibold mt-1 d-table">includes 3 x 0.90g + 1 x 0.40g or 8 x
                                        0.40g</small>
                                </div>
                                <div class="ado-package-item-right">
                                    <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-decrease"><i
                                            class="fas fa-minus"></i></a>
                                    <div class="input-group ado-package-item-input-group">
                                        <input type="text" class="form-control shadow-none px-3 ado-package-item-input"
                                            aria-label="Quantity" value="0.90">
                                        <select class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                                            aria-label="Measure">
                                            <option value="gm">gm</option>
                                            <option value="kg" selected="">kg</option>
                                        </select>
                                    </div>
                                    <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-increase"><i
                                            class="fas fa-plus"></i></a>
                                </div>
                            </label>
                        </div>
                        <div class="col-md-6">
                            <label class="ado-package-item" for="checkmark4">
                                <input type="checkbox" name="" id="checkmark4" class="ado-package-check">
                                <div class="ado-package-item-left"></div>
                                <div class="ado-package-item-center">
                                    <p class="ado-package-price">$500</p>
                                    <small class="fw-semibold mt-1 d-table">typically 7 x 0.90g</small>
                                </div>
                                <div class="ado-package-item-right">
                                    <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-decrease"><i
                                            class="fas fa-minus"></i></a>
                                    <div class="input-group ado-package-item-input-group">
                                        <input type="text" class="form-control shadow-none px-3 ado-package-item-input"
                                            aria-label="Quantity" value="0.90">
                                        <select class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                                            aria-label="Measure">
                                            <option value="gm">gm</option>
                                            <option value="kg" selected="">kg</option>
                                        </select>
                                    </div>
                                    <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-increase"><i
                                            class="fas fa-plus"></i></a>
                                </div>
                            </label>
                        </div>
                    </div>
                    <p class="co-title-2 mt-4 mb-2">Drivers</p>
                    <div class="ado-drivers-list">
                        <label for="drcheckmark1" class="ado-driver-item">
                            <input type="checkbox" name="" id="drcheckmark1" class="ado-driver-check">
                            <div class="ado-driver-item-left">
                                <div class="ado-driver-dp-holder">
                                    <img src="images/dp-2.webp" width="60" height="60"
                                        class="object-fit-cover w-100 h-100" alt="Driver Name">
                                </div>
                                <div class="ado-driver-cntnt-holder">
                                    <p class="ado-driver-name1 mb-1">Driver 1 <span
                                            class="badge badge-green-1 ms-2">Available</span></p>
                                    <p class="ado-driver-areacode1">Area Code: <strong>M2N-3x1</strong></p>
                                </div>
                            </div>
                            <div class="ado-driver-item-right text-end">
                                <p class="ado-driver-select-btn d-table text-center ms-auto">Select</p>
                            </div>
                        </label>
                        <label for="drcheckmark2" class="ado-driver-item">
                            <input type="checkbox" name="" id="drcheckmark2" class="ado-driver-check">
                            <div class="ado-driver-item-left">
                                <div class="ado-driver-dp-holder">
                                    <img src="images/dp-3.webp" width="60" height="60"
                                        class="object-fit-cover w-100 h-100" alt="Driver Name">
                                </div>
                                <div class="ado-driver-cntnt-holder">
                                    <p class="ado-driver-name1 mb-1">Driver 2 <span
                                            class="badge badge-red-1 ms-2">Offline</span>
                                    </p>
                                    <p class="ado-driver-areacode1">Area Code: <strong>M2N-3x1</strong></p>
                                </div>
                            </div>
                            <div class="ado-driver-item-right text-end">
                                <p class="ado-driver-select-btn d-table text-center ms-auto">Select</p>
                            </div>
                        </label>
                        <label for="drcheckmark3" class="ado-driver-item">
                            <input type="checkbox" name="" id="drcheckmark3" class="ado-driver-check">
                            <div class="ado-driver-item-left">
                                <div class="ado-driver-dp-holder">
                                    <img src="images/dp-4.webp" width="60" height="60"
                                        class="object-fit-cover w-100 h-100" alt="Driver Name">
                                </div>
                                <div class="ado-driver-cntnt-holder">
                                    <p class="ado-driver-name1 mb-1">Driver 3 <span
                                            class="badge badge-orange-1 ms-2">In-progress</span></p>
                                    <p class="ado-driver-areacode1">Area Code: <strong>M2N-3x1</strong></p>
                                </div>
                            </div>
                            <div class="ado-driver-item-right text-end">
                                <p class="ado-driver-select-btn d-table text-center ms-auto">Select</p>
                            </div>
                        </label>
                        <label for="drcheckmark4" class="ado-driver-item">
                            <input type="checkbox" name="" id="drcheckmark4" class="ado-driver-check">
                            <div class="ado-driver-item-left">
                                <div class="ado-driver-dp-holder">
                                    <img src="images/dp-1.webp" width="60" height="60"
                                        class="object-fit-cover w-100 h-100" alt="Driver Name">
                                </div>
                                <div class="ado-driver-cntnt-holder">
                                    <p class="ado-driver-name1 mb-1">Driver 4 <span
                                            class="badge badge-green-1 ms-2">Available</span></p>
                                    <p class="ado-driver-areacode1">Area Code: <strong>M2N-3x1</strong></p>
                                </div>
                            </div>
                            <div class="ado-driver-item-right text-end">
                                <p class="ado-driver-select-btn d-table text-center ms-auto">Select</p>
                            </div>
                        </label>
                        <label for="drcheckmark5" class="ado-driver-item">
                            <input type="checkbox" name="" id="drcheckmark5" class="ado-driver-check">
                            <div class="ado-driver-item-left">
                                <div class="ado-driver-dp-holder">
                                    <img src="images/dp-2.webp" width="60" height="60"
                                        class="object-fit-cover w-100 h-100" alt="Driver Name">
                                </div>
                                <div class="ado-driver-cntnt-holder">
                                    <p class="ado-driver-name1 mb-1">Driver 5 <span
                                            class="badge badge-green-1 ms-2">Available</span></p>
                                    <p class="ado-driver-areacode1">Area Code: <strong>M2N-3x1</strong></p>
                                </div>
                            </div>
                            <div class="ado-driver-item-right text-end">
                                <p class="ado-driver-select-btn d-table text-center ms-auto">Select</p>
                            </div>
                        </label>
                        <label for="drcheckmark6" class="ado-driver-item">
                            <input type="checkbox" name="" id="drcheckmark6" class="ado-driver-check">
                            <div class="ado-driver-item-left">
                                <div class="ado-driver-dp-holder">
                                    <img src="images/dp-3.webp" width="60" height="60"
                                        class="object-fit-cover w-100 h-100" alt="Driver Name">
                                </div>
                                <div class="ado-driver-cntnt-holder">
                                    <p class="ado-driver-name1 mb-1">Driver 6 <span
                                            class="badge badge-green-1 ms-2">Available</span></p>
                                    <p class="ado-driver-areacode1">Area Code: <strong>M2N-3x1</strong></p>
                                </div>
                            </div>
                            <div class="ado-driver-item-right text-end">
                                <p class="ado-driver-select-btn d-table text-center ms-auto">Select</p>
                            </div>
                        </label>
                    </div>
                    <div class="row align-items-center mt-4 mb-3">
                        <div class="col-md-6"></div>
                        <div class="col-md-6 text-end">
                            <a href="javascript:" class="co-closer btn-bordered-1 me-2 d-inline-block"><i
                                    class="fas fa-times me-1"></i> Close</a>
                            <a href="javascript:" class="co-closer btn-blue-1 d-inline-block"><i
                                    class="fas fa-save me-1"></i>
                                Save</a>
                        </div>
                    </div>
                </div>
            </div>
        </v-navigation-drawer>
        <div v-if="drawer" @click="drawer = false" class="backdrop"></div>
    </div>
</template>


<script setup>
import { ref } from 'vue'

const props = defineProps({
    title: String,
    items: Array
})

const drawer = ref(false)

// Expose this method to parent
function openDrawer() {
    drawer.value = true
}
defineExpose({ openDrawer })
</script>
