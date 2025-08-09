"use client";

import Link from "next/link";

export default function MegaMenu() {
  return (
    <div className="tb-megamenu tb-megamenu-top-menu-4" role="navigation" aria-label="Main navigation">
      <div className="nav-collapse always-show">
        <ul className="tb-megamenu-nav nav level-0 items-14">
          <li className="tb-megamenu-item level-1 mega">
            <a href="https://elementary.assam.gov.in/" target="_blank" rel="noreferrer">Main</a>
          </li>
          <li className="tb-megamenu-item level-1 mega active active-trail">
            <Link href="/">
              <i className="fa fa-home" /> Home
            </Link>
          </li>

          <li className="tb-megamenu-item level-1 mega mega-align-justify dropdown">
            <a href="#" className="dropdown-toggle" aria-expanded="false" onClick={(e) => e.preventDefault()}>
              Information &amp; Services <span className="caret" />
            </a>
            <div className="tb-megamenu-submenu dropdown-menu mega-dropdown-menu nav-child">
              <div className="mega-dropdown-inner">
                <div className="tb-megamenu-row row-fluid">
                  <div className="tb-megamenu-column span4 mega-col-nav">
                    <div className="tb-megamenu-column-inner mega-inner clearfix">
                      <ul className="tb-megamenu-subnav mega-nav level-1 items-3">
                        <li className="tb-megamenu-item level-2 mega">
                          <a href="/information-services/recruitment-notice">Recruitment Notice</a>
                        </li>
                        <li className="tb-megamenu-item level-2 mega">
                          <a href="/information-services/governmentprovincialised-elementary-schools">Govt/Provincialised Schools</a>
                        </li>
                        <li className="tb-megamenu-item level-2 mega">
                          <a href="/information-services/sub-ordinate-offices-of-elementary-education">Sub-ordinate Offices</a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="tb-megamenu-column span4 mega-col-nav">
                    <div className="tb-megamenu-column-inner mega-inner clearfix">
                      <ul className="tb-megamenu-subnav mega-nav level-1 items-4">
                        <li className="tb-megamenu-item level-2 mega">
                          <a href="/taxonomy/term/5890">ePrastuti</a>
                        </li>
                        <li className="tb-megamenu-item level-2 mega">
                          <a href="/information-services/project-steering-commitee">Project Steering Committee</a>
                        </li>
                        <li className="tb-megamenu-item level-2 mega">
                          <a href="/information-services/content-management-responsibility-matrix">CMR Matrix</a>
                        </li>
                        <li className="tb-megamenu-item level-2 mega">
                          <a href="/information-services/information-regarding-disaster-management">Disaster Management</a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="tb-megamenu-column span4 mega-col-nav">
                    <div className="tb-megamenu-column-inner mega-inner clearfix">
                      <div className="tb-megamenu-block tb-block tb-megamenu-block">
                        <div className="block-inner">
                          <div className="content">
                            <div className="megamenu_news">
                              <img src="https://dee.assam.gov.in/sites/all/themes/swf/images/info-service.jpg" alt="info-service" />
                              <p>We have tried to link all Information &amp; Services together to help you locate them faster.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>

          <li className="tb-megamenu-item level-1 mega mega-align-justify dropdown">
            <a href="#" className="dropdown-toggle" aria-expanded="false" onClick={(e) => e.preventDefault()}>
              Documents <span className="caret" />
            </a>
            <div className="tb-megamenu-submenu dropdown-menu mega-dropdown-menu nav-child">
              <div className="mega-dropdown-inner">
                <div className="tb-megamenu-row row-fluid">
                  <div className="tb-megamenu-column span4 mega-col-nav">
                    <div className="tb-megamenu-column-inner mega-inner clearfix">
                      <ul className="tb-megamenu-subnav mega-nav level-1 items-4">
                        <li className="tb-megamenu-item level-2 mega"><a href="/documents/acts-1">Acts</a></li>
                        <li className="tb-megamenu-item level-2 mega"><a href="/documents/budget-0">Budget</a></li>
                        <li className="tb-megamenu-item level-2 mega"><a href="/documents/minutes-of-meeting">Minutes of Meeting</a></li>
                        <li className="tb-megamenu-item level-2 mega"><a href="/taxonomy/term/5789">Notifications</a></li>
                      </ul>
                    </div>
                  </div>
                  <div className="tb-megamenu-column span4 mega-col-nav">
                    <div className="tb-megamenu-column-inner mega-inner clearfix">
                      <ul className="tb-megamenu-subnav mega-nav level-1 items-4">
                        <li className="tb-megamenu-item level-2 mega"><a href="/taxonomy/term/5790">Office Circulars</a></li>
                        <li className="tb-megamenu-item level-2 mega"><a href="/documents/office-memorandum-1">Office Memorandum</a></li>
                        <li className="tb-megamenu-item level-2 mega"><a href="/documents/promotion-order">Promotion Order</a></li>
                        <li className="tb-megamenu-item level-2 mega"><a href="/documents/covid-19">COVID-19</a></li>
                      </ul>
                    </div>
                  </div>
                  <div className="tb-megamenu-column span4 mega-col-nav">
                    <div className="tb-megamenu-column-inner mega-inner clearfix">
                      <div className="tb-megamenu-block tb-block tb-megamenu-block">
                        <div className="block-inner">
                          <div className="content">
                            <div className="megamenu_news">
                              <img src="https://dee.assam.gov.in/sites/all/themes/swf/images/documents.jpg" alt="documents" />
                              <p>A document repository where all types of documents can be searched quickly.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>

          <li className="tb-megamenu-item level-1 mega mega-align-justify dropdown">
            <a href="#" className="dropdown-toggle" aria-expanded="false" onClick={(e) => e.preventDefault()}>
              About Us <span className="caret" />
            </a>
            <div className="tb-megamenu-submenu dropdown-menu mega-dropdown-menu nav-child">
              <div className="mega-dropdown-inner">
                <div className="tb-megamenu-row row-fluid">
                  <div className="tb-megamenu-column span4 mega-col-nav">
                    <div className="tb-megamenu-column-inner mega-inner clearfix">
                      <ul className="tb-megamenu-subnav mega-nav level-1 items-2">
                        <li className="tb-megamenu-item level-2 mega"><a href="/about-us/who-we-are-3">Who we are</a></li>
                        <li className="tb-megamenu-item level-2 mega"><a href="/about-us/what-we-do-2">What we do</a></li>
                      </ul>
                    </div>
                  </div>
                  <div className="tb-megamenu-column span4 mega-col-nav">
                    <div className="tb-megamenu-column-inner mega-inner clearfix">
                      <ul className="tb-megamenu-subnav mega-nav level-1 items-2">
                        <li className="tb-megamenu-item level-2 mega"><a href="/taxonomy/term/5861">Citizen Charter</a></li>
                        <li className="tb-megamenu-item level-2 mega"><a href="/about-us/history-2">History</a></li>
                      </ul>
                    </div>
                  </div>
                  <div className="tb-megamenu-column span4 mega-col-nav">
                    <div className="tb-megamenu-column-inner mega-inner clearfix">
                      <div className="tb-megamenu-block tb-block tb-megamenu-block">
                        <div className="block-inner">
                          <div className="content">
                            <div className="megamenu_news">
                              <img src="https://dee.assam.gov.in/sites/all/themes/swf/images/about-us.jpg" alt="about" />
                              <p>Find information on ministers, officials, vision, mission, and functions.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>

          <li className="tb-megamenu-item level-1 mega">
            <Link href="/contact-us">Contact Us</Link>
          </li>
        </ul>
      </div>
    </div>
  );
} 